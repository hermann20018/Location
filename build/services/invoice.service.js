"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoiceService = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const handlebars_1 = __importDefault(require("handlebars"));
const puppeteer_1 = __importDefault(require("puppeteer"));
class InvoiceService {
    static async generatePdf(data) {
        try {
            // Charger le template Handlebars
            const templatePath = path_1.default.join(__dirname, "..", "templates", "facture-repartition.hbs");
            const templateContent = fs_1.default.readFileSync(templatePath, "utf-8");
            // Compiler le template avec Handlebars
            const template = handlebars_1.default.compile(templateContent);
            const html = template(data);
            //  Lancer Puppeteer pour générer le PDF
            const browser = await puppeteer_1.default.launch({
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
            });
            await browser.close();
            //  Retourner le buffer PDF
            return pdfBuffer;
        }
        catch (error) {
            console.error("Erreur génération PDF :", error);
            throw new Error("Impossible de générer le PDF.");
        }
    }
}
exports.InvoiceService = InvoiceService;
//# sourceMappingURL=invoice.service.js.map