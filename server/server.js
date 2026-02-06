import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/db.js";
import userRoute from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumerRoutes.js";
import aiRouter from "./routes/aiRoutes.js";


const app=express();
const PORT=process.env.PORT || 3000 ;

app.use(express.json());
app.use(cors())
await connectDB();

app.get("/",(req,res)=>res.send("Server is live......"))
app.use("/api/users",userRoute);
app.use("/api/resume",resumeRouter);
app.use("/api/ai",aiRouter);

app.listen(PORT,()=>{
    console.log(`Server is runing on port ${PORT}`);
})