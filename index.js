import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv";
 import route  from "./src/taskRoutes.js"
//import { protect } from "./src/middlewares/authMiddleware.js";
import router from "./src/authRoutes.js";

const app = express();
app.use(express.json())

app.use("/api/auth", route);
app.use("/api/auth", router);


mongoose
    .connect("mongodb://localhost:27017/Task")
    .then(() => {
        console.log("MongoDB connected");
        app.listen(5000, () =>
            console.log(`server running on port 5000`))
    })
    .catch((err) =>
        console.log(err));