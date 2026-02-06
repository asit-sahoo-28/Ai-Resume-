// import jwt from "jsonwebtoken";

// const protect=async(req,res,next)=>{
//     if(!token){
//         return res.status(401).json({message:"Unauthorized"});
//     }
//     try{
//      const decoded=jwt.verify(token,process.env.JWT_SECRET)
//      req.userId=decoded.userId;
//      next();

//     }catch(error){
//         return res.status(401).json({message:"Unauthorized"});

//     }
// }

// export default protect;


import jwt from "jsonwebtoken";

const protect = async (req, res, next) => {
  let token;

  // 1️⃣ Get token from Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // 2️⃣ If token not found
  if (!token) {
    return res.status(401).json({ message: "Unauthorized - No token" });
  }

  try {
    // 3️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4️⃣ Attach user info to request
    req.userId = decoded.userId;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized - Invalid token" });
  }
};

export default protect;
