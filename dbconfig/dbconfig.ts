import mongoose from 'mongoose';

let connected = false;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

const connectToDb = async() => {
    if(connected) {
      console.log("Already connected to DB");
      return;
    }
    try {
      await mongoose.connect(MONGODB_URI);
      connected = true;
      console.log("Connected to DB");
    } catch(error) {
      console.log("Error connecting to DB", error);
      process.exit(1);
    }
}
export default connectToDb;