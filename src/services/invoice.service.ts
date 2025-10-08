import fs from "fs";
import path from "path";
import Handlebars from "handlebars";
import puppeteer from "puppeteer";


interface RepartitionItem {
  nom: string;
  numDecompteur: string;
  consommation: number;
  montantapayer: number;

}
 
interface FactureData {
  montantFacture: number;
  totalConsommation: number;
  prixUnitaire: number;
  fraisTransaction?: number;
  montantFrais?: number;
  dateFacture: string,
  dateFin: string,
  mois: string,
  repartition: RepartitionItem[];
}
 
export class InvoiceService {
  static async generatePdf(data: FactureData): Promise<Buffer> {
    try {
      // Charger le template Handlebars
      const templatePath = path.join(__dirname, "..", "templates", "facture-repartition.hbs");
      const templateContent = fs.readFileSync(templatePath, "utf-8");

      // Compiler le template avec Handlebars
      const template = Handlebars.compile(templateContent);
      const html = template(data);
 
      //  Lancer Puppeteer pour générer le PDF
        const browser = await puppeteer.launch({
        headless: true,
        executablePath: "C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe", // <-- chemin vers Brave
        args: ["--no-sandbox", "--disable-setuid-sandbox"]
      });
      const page = await browser.newPage();
 
      // Charger le HTML généré
      await page.setContent(html, { waitUntil: "networkidle0" });
 
      // Générer le PDF
      const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true,
        margin: { top: "20px", bottom: "20px", left: "20px", right: "20px" }
      }) as Buffer;
 
      await browser.close();
 
      //  Retourner le buffer PDF
      return pdfBuffer;
 
    } catch (error) {
      console.error("Erreur génération PDF :", error);
      throw new Error("Impossible de générer le PDF.");
    }
  }
}
 