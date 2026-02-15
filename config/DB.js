import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MOGODB_URL)
        
        console.log(`Mongosse are connect on the url of ${conn.connection.host}`)
    } catch (error) {
        console.log(error.message)
    }
}

export default connectDB