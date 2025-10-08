"use strict";
// import {Request, Response} from "express";
// import { AppDataSource } from "../data-source";
// import { PartLocataire } from "../entity/PartLocataire";
// const partRepository= AppDataSource.getRepository(PartLocataire);
// export const getMontantapayer= async (req: Request, res: Response)=> {
//     try {
//         const {factureId, locataireId} = req.params;
//         const partlocataire= await partRepository.findOne({
//             where: {
//                 facture: {id: Number(factureId)},
//                 locataire: {id: Number(locataireId)}
//             },
//             relations:["locataire", "facture"]
//         });
//         if(!partlocataire) {
//             return res.status(404).json({message: "Part locataire non trouvé"});
//         }
//         res.json({
//             locataire: partlocataire.locataire.nom,
//             montantapayer: partlocataire.montantapayer,
//             factureId: partlocataire.id
//         });
//     } catch(err) {
//         console.error(err);
//         res.status(500).json({ message: "Erreur serveur"});
//     }
// };
//# sourceMappingURL=partlocataire.controller.js.map