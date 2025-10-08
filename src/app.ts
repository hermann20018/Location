const express= require("express");
import { config } from "dotenv";
import compteurRoutes from "./routes/compteur.route";
import decompteurRoutes from "./routes/decompteur.route";
import factureRoutes from "./routes/facture.route";
import locataireRoutes from "./routes/locataire.routes"
import consomRoutes from "./routes/consommation.route"
import userRoutes from "./routes/user.route";
import invoiceRoutes from "./routes/invoice.route";


const cors= require("cors");
// const path= require("path");
config();


const app= express();

app.use(express.json());

//Pour restreindre cors à mon frontend
app.use(cors({ origin: 'http://localhost:5173'}))

app.use("/compteurs", compteurRoutes);
app.use("/decompteurs", decompteurRoutes);
app.use("/factures", factureRoutes);
app.use("/locataires", locataireRoutes);
app.use("/consommations", consomRoutes);
app.use("/users", userRoutes);
app.use("/api", invoiceRoutes)
// app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
export default app;