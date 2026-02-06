import express from "express";
import { getUserById, getUserResume, loginUser, registerUser } from "../controllers/userController.js";
import protect from "../middlewares/AuthMiddleware.js";


const userRoute=express.Router();

userRoute.post("/register",registerUser);
userRoute.post("/login",loginUser);
userRoute.get("/data",protect,getUserById);
userRoute.get("/resumes",protect,getUserResume);

export default userRoute;