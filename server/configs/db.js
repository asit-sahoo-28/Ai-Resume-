import mongoose from "mongoose";

const connectDB=async()=>{
    try{
      mongoose.connection.on("connected",()=>{console.log("Database connected successfully")})
      let mongoURI=process.env.MONGO_URL;
      const projectName="Resume";

      if(!mongoURI){
        throw new Error("MOGODB_URI enviroment variable not set")
      }
      if(mongoURI.endsWith("/")){
        mongoURI=mongoURI.slice(0,-1)
      }
      await mongoose.connect(`${mongoURI}/${projectName}`)
    }catch(error){
        console.log("Error connecting to MongoDb;",error)

    }
}

export default connectDB;