import app from "./app.js";
import dotenv from "dotenv";
import { dbConnection } from "./database/dbConnection.js";

dotenv.config({ path: "./config/config.env" });

// Connect DB once
dbConnection();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
