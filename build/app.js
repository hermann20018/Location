"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const dotenv_1 = require("dotenv");
const compteur_route_1 = __importDefault(require("./routes/compteur.route"));
const decompteur_route_1 = __importDefault(require("./routes/decompteur.route"));
const facture_route_1 = __importDefault(require("./routes/facture.route"));
const locataire_routes_1 = __importDefault(require("./routes/locataire.routes"));
const consommation_route_1 = __importDefault(require("./routes/consommation.route"));
const user_route_1 = __importDefault(require("./routes/user.route"));
const invoice_route_1 = __importDefault(require("./routes/invoice.route"));
const cors = require("cors");
// const path= require("path");
(0, dotenv_1.config)();
const app = express();
app.use(express.json());
//Pour restreindre cors à mon frontend
app.use(cors({ origin: 'http://localhost:5173' }));
app.use("/compteurs", compteur_route_1.default);
app.use("/decompteurs", decompteur_route_1.default);
app.use("/factures", facture_route_1.default);
app.use("/locataires", locataire_routes_1.default);
app.use("/consommations", consommation_route_1.default);
app.use("/users", user_route_1.default);
app.use("/api", invoice_route_1.default);
// app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
exports.default = app;
//# sourceMappingURL=app.js.map