
import mongoose from 'mongoose'

const connectDB = async () => {
    try {

        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB connected already.")
    } catch (error) {
        console.log("Could not connect to DB.", error)
        process.exit(1)
    }
}


export default connectDB