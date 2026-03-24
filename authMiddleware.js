import jwt from "jsonwebtoken";

const authMiddleware = (req,res,next)=>{
    const header=req.header("Authorization");

    if(!header){
        return res.status(401).json({message:"no token"})
    }

    const token = header.split(" ")[1];

    try{
        const verified=jwt.verify(token,process.env.JWT_SECRET);
        req.user=verified;
        next();
    }catch{
        res.status(401).json({message:"invalid token"})
    }
};

export default authMiddleware;