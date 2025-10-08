"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFacturePdf = void 0;
const invoice_service_1 = require("../services/invoice.service");
const facture_controller_1 = require("./facture.controller"); // on réutilise la fonction de récupération de données
const getFacturePdf = async (req, res) => {
    try {
        const { id } = req.params;
        // Récupérer les données de la facture
        const repartitionDataRes = await (0, facture_controller_1.getRepartitionFactureForPDF)(id, req.user.id);
        if (!repartitionDataRes) {
            return res.status(404).json({ message: "Facture introuvable" });
        }
        // Générer le PDF
        const dateFactureFormatted = repartitionDataRes.dateFacture;
        const dateFinFormatted = repartitionDataRes.dateFin;
        const pdfBuffer = await invoice_service_1.InvoiceService.generatePdf({
            montantFacture: repartitionDataRes.montantFacture,
            totalConsommation: repartitionDataRes.totalConsommation,
            prixUnitaire: Math.ceil(repartitionDataRes.prixUnitaire),
            dateFacture: dateFactureFormatted,
            dateFin: dateFinFormatted,
            repartition: repartitionDataRes.repartition.map(r => ({
                ...r,
                montantapayer: Math.ceil(r.montantapayer),
            })),
            montantFrais: repartitionDataRes.montantFrais,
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
    }
    catch (err) {
        console.error("Erreur génération PDF:", err);
        res.status(500).json({ message: "Erreur génération PDF" });
    }
};
exports.getFacturePdf = getFacturePdf;
//# sourceMappingURL=invoice.controller.js.map