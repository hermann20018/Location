import {Request, Response, NextFunction} from "express"
import jwt from "jsonwebtoken";
import {config} from "dotenv";

config();

const JWT_SECRET= process.env.JWT_SECRET!

interface JwtPayload{
    id: number;
    email: string;
    role: string;
}

declare module "express-serve-static-core" {
  interface Request {
    user?: JwtPayload; // ajoute la propriété `user` optionnelle
  }
}

export const authenticateToken= (req: Request, res: Response, next: NextFunction) =>{
    const authHeader= req.headers["authorization"];
    const token= authHeader && authHeader.split(" ")[1];

    if(!token){
         return res.status(401).json({ message: "Token manquant" });
    }
    try{
        const payload= jwt.verify(token, JWT_SECRET) as JwtPayload;
        req.user= payload;
        next();
    }catch(err){
       return res.status(403).json({message: "Token invalide ou expiré"});
    }
};

