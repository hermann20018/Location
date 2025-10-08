import {Request, Response} from "express"
import bcrypt from "bcryptjs";
import { User } from "../entity/User";
import { AppDataSource } from "../data-source";
import  jwt  from "jsonwebtoken";
import { config } from "dotenv";
config();
 const userRepository= AppDataSource.getRepository(User);
const JWT_SECRET= process.env.JWT_SECRET!;

export const register= async (req: Request, res: Response) =>{
   const {nomProprietaire, email, password} =req.body;
   if (!nomProprietaire ||!email || !password) {
    return res.status(400).json({ message: "Veuillez renseigner les champs" });
  }
   try{
    const hashedPassword= await bcrypt.hash(password, 12);
    const userRep= AppDataSource.getRepository(User);

    const user= userRep.create({nomProprietaire, email, password: hashedPassword});
    await userRep.save(user);
    res.status(201).json({message: "Utilisateur créé" });

   }catch(err : any){
    if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Cet email est déjà utilisé" });
    }
    res.status(500).json({ message: "Erreur lors de la création", error: err.message });
}
}

export const login= async (req: Request, res: Response) => {
   const {email, password} = req.body;

   if (!email || !password) {
    return res.status(400).json({ message: "Email et mot de passe sont requis" });
   }
   try {
      const userRepo= AppDataSource.getRepository(User);
      const user= await userRepo.findOne({ where: {email}});

      if (!user){
         return res.status(400).json({message: "Email ou mot de passe incorrect"});
      }

      const isMatch= await bcrypt.compare(password, user.password);
      if(!isMatch) {
         return res.status(400).json({message: "Email ou mot de passe incorrect"});
      }

      const token= jwt.sign({
         id: user.id, email: user.email, role: user.role
      },
      JWT_SECRET,
      // { expiresIn: "1h" }
   );
    res.status(200).json({ message: "Connexion réussie", token, user: { id: user.id, nomProprietaire: user.nomProprietaire, email: user.email, role: user.role } });

   } catch(err: any){
       res.status(500).json({ message: "Erreur lors de la connexion", error: err.message });
   }
}
