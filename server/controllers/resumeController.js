// import imagekit from "../configs/imagekit.js";
// import Resume from "../models/Resume.js";
// import fs from "fs";
// //controller to create resume
// export const createResume=async(req,res)=>{
//     try {
//         const userId=req.userId;
//         const {title}=req.body;


//         const newResume=await Resume.create({userId,title})
//         return res.status(201).json({message:"Resume created successfully",resume:newResume})
//     } catch (error) {
//         return res.status(400).json({message:error.message});
//     }
// }


// //controller to delete the resume
// export const deleteResume=async(req,res)=>{
//     try {
//         const userId=req.userId;
//         const {resumeId}=req.params;

//         await Resume.findOneAndDelete({userId,_id:resumeId})
//         return res.status(201).json({message:"Resume deleted Successfully"})
//     } catch (error) {
//         return res.status(400).json({message:error.message});
//     }
// }



// //get user resume by id

// export const getResumeById=async(req,res)=>{
//     try {
//         const userId=req.userId;
//         const {resumeId}=req.params;

//        const resume=await Resume.findOne({userId,_id:resumeId})
//        if(!resume){
//         return res.status(404).json({message:"Resume not found"})
//        }
//        resume.__v = undefined;
//        resume.createdAt=undefined;
//        resume.updatedAt=undefined;
//         return res.status(200).json({resume})
//     } catch (error) {
//         return res.status(400).json({message:error.message});
//     }
// }


// //get resume by id pulic
// export const getPublicResumeById=async(req,res)=>{
//     try {
//         const {resumeId}=req.params;
//         const resume=await Resume.findOne({public:true,_id:resumeId})
//         if(!resume){
//             return res.status(404).json({message:"Resume not found"})
            
//         }
//          return res.status(200).json({resume})
//     } catch (error) {
//      return res.status(400).json({message:error.message});   
//     }
// }


// //controller for upadating a resume
// export const upadteResume=async(req,res)=>{
//     try {
//         const userId=req.userId;
//         const {resumeId,resumeData,removeBackground}=req.body
//         const image=req.file;


//         let resumeDataCopy;
//         if(typeof resumeData === "string"){
//             resumeDataCopy = await JSON.parse(resumeData)
//         }else{
//             resumeDataCopy=structuredClone(resumeData)
//         }
//         if(image){

//             const imageBufferData=fs.createReadStream(image.path)

//             const response=await imagekit.files.upload({
//                 file: imageBufferData,
//                 fileName:"resume.png",
//                 folder:"user-resumes",
//                 transformation:{
//                     pre:"w-300,h-300,fo-face,z-0.75" + (removeBackground ? ",e-bgremove":" ")
//                 }
//             })

//             resumeDataCopy.personal_info.image=response.url
//         }


//         const resume=await Resume.findByIdAndUpdate({userId,_id:resumeId},resumeDataCopy,{new:true})
//         return res.status(200).json({message:"Saved successfullay",resume})
//     } catch (error) {
//         return res.status(400).json({message:error.message});  
        
//     }
// }










import imagekit from "../configs/imagekit.js";
import Resume from "../models/Resume.js";
import fs from "fs";

/* =========================
   CREATE RESUME
========================= */
export const createResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const newResume = await Resume.create({
      userId,
      title,
    });

    return res.status(201).json({
      message: "Resume created successfully",
      resume: newResume,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

/* =========================
   DELETE RESUME
========================= */
export const deleteResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    await Resume.findOneAndDelete({ _id: resumeId, userId });

    return res.status(200).json({
      message: "Resume deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

/* =========================
   GET RESUME (PRIVATE)
========================= */
export const getResumeById = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    const resume = await Resume.findOne({ _id: resumeId, userId });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    // Hide unwanted fields
    resume.__v = undefined;
    resume.createdAt = undefined;
    resume.updatedAt = undefined;

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

/* =========================
   GET RESUME (PUBLIC)
========================= */
export const getPublicResumeById = async (req, res) => {
  try {
    const { resumeId } = req.params;

    const resume = await Resume.findOne({
      _id: resumeId,
      public: true,
    });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

/* =========================
   UPDATE RESUME (SAVE CHANGES)
========================= */
export const upadteResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId, resumeData, removeBackground } = req.body;
    const image = req.file;

    if (!resumeId || !resumeData) {
      return res.status(400).json({
        message: "resumeId or resumeData missing",
      });
    }

    // ✅ Parse resumeData safely
    let resumeDataCopy;
    if (typeof resumeData === "string") {
      resumeDataCopy = JSON.parse(resumeData);
    } else {
      resumeDataCopy = JSON.parse(JSON.stringify(resumeData));
    }

    // Ensure nested objects exist
    if (!resumeDataCopy.personal_info) {
      resumeDataCopy.personal_info = {};
    }

    /* =========================
       IMAGE UPLOAD (OPTIONAL)
    ========================= */
    if (image) {
      const imageBuffer = fs.createReadStream(image.path);

      const response = await imagekit.files.upload({
        file: imageBuffer,
        fileName: "resume.png",
        folder: "user-resumes",
        transformation: {
          pre:
            "w-300,h-300,fo-face,z-0.75" +
            (removeBackground ? ",e-bgremove" : ""),
        },
      });

      resumeDataCopy.personal_info.image = response.url;
    }

    /* =========================
       DATABASE UPDATE
    ========================= */
    const resume = await Resume.findOneAndUpdate(
      { _id: resumeId, userId },
      resumeDataCopy,
      { new: true }
    );

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({
      message: "Saved successfully",
      resume,
    });
  } catch (error) {
    console.error("Update Resume Error:", error);
    return res.status(400).json({ message: error.message });
  }
};

/* =========================
   UPDATE VISIBILITY
========================= */
export const updateVisibility = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId, public: isPublic } = req.body;

    if (!resumeId) {
      return res.status(400).json({ message: "resumeId required" });
    }

    const resume = await Resume.findOneAndUpdate(
      { _id: resumeId, userId },
      { public: isPublic },
      { new: true }
    );

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({
      message: "Visibility updated",
      resume,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
