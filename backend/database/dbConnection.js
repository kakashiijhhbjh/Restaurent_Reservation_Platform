import mongoose from "mongoose";

export const dbConnection = () => {
  mongoose
    .connect(process.env.MONGO_URI, {
      dbName: "RESERVATION",
    })
    .then(() => console.log("Connected to database successfully!"))
    .catch((err) => console.log("MongoDB connection error: ", err));
};

dbConnection();
