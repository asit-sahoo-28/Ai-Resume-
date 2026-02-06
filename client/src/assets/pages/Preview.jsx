// import React, { useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// import api from '../../configs/api';

// const Preview = () => {
//   const {resumeId}=useParams()

//   const [isLoading,setIsLoading]=useState(true);
//   const [resumeData,setResumeData]=useState(null)

//   const loadResume=async()=>{
//     try {
//       const {data}=await api.get("/api/resume/public/" + resumeId)
//       setResumeData(data.resume)
//     } catch (error) {
//       console.log(error.message);
      
//     }finally{
//       setIsLoading(false)
//     }
//   }
//   useEffect(()=>{
//     loadResume()
//   },[])
//   return (
//     <div>Preview</div>
//   )
// }

// export default Preview



import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../configs/api";
import ResumePreview from "../componets/ResumePreview";

const Preview = () => {
  const { resumeId } = useParams();

  const [isLoading, setIsLoading] = useState(true);
  const [resumeData, setResumeData] = useState(null);

  const loadResume = async () => {
    try {
      const { data } = await api.get("/api/resume/public/" + resumeId);
      setResumeData(data.resume);
    } catch (error) {
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadResume();
  }, []);

  // ✅ THIS IS WHAT YOU WRITE IN RETURN
  if (isLoading) {
    return <div className="p-6 text-center">Loading resume...</div>;
  }

  if (!resumeData) {
    return <div className="p-6 text-center">Resume not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-100 min-h-screen">
      <ResumePreview
        data={resumeData}
        template={resumeData.template}
        accentColor={resumeData.accent_color}
      />
    </div>
  );
};

export default Preview;
