import mongoose from 'mongoose';

let connected = false;

const connectDB = async () => {
    mongoose.set('strictQuery', true); //only fields defined in the schema will be saved to db

    //If the db already connected don't connect again
    if (connected) {
        console.log('MongoDB already connected');
        return;
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        connected = true;
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.log('MongoDB connection failed', error);
    }
};

export default connectDB;
