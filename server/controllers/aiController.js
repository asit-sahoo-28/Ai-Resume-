


//controller for enhancing a resumes professional summary

import { response } from "express";
import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";

export const enhanceProfessionalSummary=async(req,res)=>{
    try{
      const {userContent}=req.body;
      if(!userContent){
        return res.status(400).json({messsage:"missing required fields"})
      }
    const response=await ai.chat.completions.create({
         model: process.env.OPENAI_MODEL,
         messages: [
              { role: "system", content: "You are an export in resume writing. Your task is to enhance the professional summary of a resume .The summary shoud be 1-2 sentences also highlighting key skills, experience,and career objectives.make it compelling and ATS-friendly. and only return text no options or anything else." },
              {
                      role: "user",
                      content: userContent,
        },
    ],
      })
      const enhancedContent=response.choices[0].message.content;
      return res.status(200).json({enhancedContent})
    }catch(error){
        return res.status(400).json({message:error.message})

    }
}





export const enhanceJobDescription=async(req,res)=>{
    try{
      const {userContent}=req.body;
      if(!userContent){
        return res.status(400).json({messsage:"missing required fields"})
      }
    const response=await ai.chat.completions.create({
         model: process.env.OPENAI_MODEL,
         messages: [
              { role: "system", content: "You are an export in resume writing. Your task is to  enhance the job description of a resume .The description shoud be 1-2 sentences also highlighting key responsibilites and achievement. use action verbs and quantifiable results where possible.make it ATS-friendly. and only return text no options or anything else." },
              {
                      role: "user",
                      content: userContent,
        },
    ],
      })
      const enhancedContent=response.choices[0].message.content;
      return res.status(200).json({enhancedContent})
    }catch(error){
        return res.status(400).json({message:error.message})

    }
}




 //controller for uploading a resume to the database

 
export const uploadResumes=async(req,res)=>{
    try{
     const {resumeText,title}=req.body;
     const userId=req.userId;

     if(!resumeText){
        return res.status(400).json({message:"Missing required fields"})
     }
     const systemPromt="you are an export AI Agent to extract data from resume."
     const userPromt=`extract data from this resume:${resumeText} Provide data in the following JSON format with no additional text before or after:
     {
    professional_summary:{type:String,default:""},
    skills:[{type:String}],
    personal_info:{
        image:{type:String,default:""},
        full_name:{type:String,default:""},
        profession:{type:String,default:""},
        email:{type:String,default:""},
        phone:{type:String,default:""},
        location:{type:String,default:""},
        linkedin:{type:String,default:""},
        website:{type:String,default:""},
    },
    experience:[
        {
            company:{type:String},
            position:{type:String},
            start_date:{type:String},
            end_date:{type:String},
            description:{type:String},
            is_current:{type:Boolean},
        }
    ],
    project:[
        {
            name:{type:String},
            type:{type:String},
            description:{type:String},
            
        }
    ],

        education:[
        {
            institution:{type:String},
            degree:{type:String},
            field:{type:String},
            graduation_date:{type:String},
            gap:{type:String},
        }
    ],

     }
     `

    const response=await ai.chat.completions.create({
         model: process.env.OPENAI_MODEL,
         messages: [
              { role: "system", content: systemPromt },
              {
                      role: "user",
                      content: userPromt,
        },
    ],
    response_format:{type: "json_object"}
      })
      const extracteData=response.choices[0].message.content;
      const parsedData=JSON.parse(extracteData)
      const newResume=await Resume.create({userId,title,...parsedData})

      res.json({resumeId:newResume._id})
    }catch(error){
        return res.status(400).json({message:error.message})

    }
}




