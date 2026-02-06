import express from "express"
import { enhanceJobDescription, enhanceProfessionalSummary, uploadResumes } from "../controllers/aiController.js";
import protect from "../middlewares/AuthMiddleware.js";


const aiRouter=express.Router();


aiRouter.post("/enhnace-pro-sum",protect,enhanceProfessionalSummary);
aiRouter.post("/enhance-job-desc",protect,enhanceJobDescription);
aiRouter.post("/upload-resume",protect,uploadResumes);

export default aiRouter;