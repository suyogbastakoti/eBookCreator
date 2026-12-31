import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";



dotenv.config();

const app = express();

// Middleware
app.use(express.json());

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));

app.use(cookieParser());

app.use("/api/auth", authRoutes);

//test route
app.get("/", (req, res) => {
    res.send("AI Ebook Creator API is running!");
});

//start server after database connection

const startServer = async()=>{
    try {

        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, ()=>{
            console.log(`Server is running on ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();




