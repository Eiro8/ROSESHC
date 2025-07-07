import mongoose from "mongoose";

const connectDB = async () => {

    mongoose.connection.on('connected', () => console.log("Banco de dados conectado"));
    await mongoose.connect(`${process.env.MONGODB_URI}`, {
        dbName: 'rhc-auth'
    });
};

export default connectDB;