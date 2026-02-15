import User from '../Models/UserDB.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'


export const register = async (req, res) => {
    
    try {
        // Take input from frontend using req.body
        
        const { username, email, password, role } = req.body
        
        const userExist = await User.findOne({ email })
        
        if (userExist) {
            return res.status(409).json({message:"user already register please use login page "})
        }
        
        // Hash password using bcrypt

        const hanshPassword = await bcrypt.hash(password, 10)


        // create user 
        
        const user = await User.create({
            username,
            email,
            password: hanshPassword,
            role
        })


        // /Send response 


        res.status(201).json({
            message: "You register sucessfully ",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role:user.role
             }
        }
            )
        



    } catch (error) {

        res.status(500).json({message:error.message})
        
    }
}

export const Login = async (req,res) => {
    try {
        const { email, password } = req.body
        
        const userExist = await User.findOne({ email })
        
        if (!userExist) {
            return res.status(404).json({
                message: "User not found "
            })
        }

        const isMatch = await bcrypt.compare(password, userExist.password)
        
        if (!isMatch) {
          return  res.status(401).json({message:"Your password is incorrect "})
        }

        const token = await jwt.sign({
            id: userExist._id,
            role: userExist.role
        }, process.env.SECRET_KEY, {
            expiresIn:"1d"
        }
        
        )


        // return reesponse

        res.status(200).json({
            message: "Your login succsfull",
             token,
            user: {
                id: userExist._id,
                username: userExist.username,
                email: userExist.email,
               
                role:userExist.role
            }
        })
        
        
    } catch (error) {
        res.status(500).json({message:error.message})
    }



}




