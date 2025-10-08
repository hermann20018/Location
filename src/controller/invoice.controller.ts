import { Request, Response } from "express";
import { InvoiceService } from "../services/invoice.service";
import { getRepartitionFactureForPDF } from "./facture.controller"; // on réutilise la fonction de récupération de données
 
export const getFacturePdf = async (req: Request & { user?: any }, res: Response) => {
  try {
    const { id } = req.params;
 
    // Récupérer les données de la facture
    const repartitionDataRes = await getRepartitionFactureForPDF(id, req.user!.id);
   
 
    if (!repartitionDataRes) {
      return res.status(404).json({ message: "Facture introuvable" });
    }
 


    // Générer le PDF
    const dateFactureFormatted = repartitionDataRes.dateFacture
  
  const dateFinFormatted = repartitionDataRes.dateFin
  const moisFormatted= repartitionDataRes.mois

  
    const pdfBuffer = await InvoiceService.generatePdf({
      montantFacture: repartitionDataRes.montantFacture,
      totalConsommation: repartitionDataRes.totalConsommation,
      prixUnitaire: Math.ceil(repartitionDataRes.prixUnitaire),
      dateFacture:dateFactureFormatted,
      dateFin:dateFinFormatted,
      mois: moisFormatted,
       repartition: repartitionDataRes.repartition.map(r => ({
    ...r,
    montantapayer: Math.ceil(r.montantapayer),
  })),
      montantFrais: Math.ceil(repartitionDataRes.montantFrais),
      fraisTransaction: repartitionDataRes.fraisTransaction,
    });
    console.log("Repartition récupérée :", repartitionDataRes.repartition);
 
    // Envoyer le PDF au frontend
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=facture-${id}.pdf`,
      "Content-Length": pdfBuffer.length
    });
 
    res.send(pdfBuffer);
  } catch (err) {
    console.error("Erreur génération PDF:", err);
    res.status(500).json({ message: "Erreur génération PDF" });
  }
};
 