"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const dotenv_1 = require("dotenv");
const CompteurPrincipal_1 = require("./entity/CompteurPrincipal");
const Consommation_1 = require("./entity/Consommation");
const Decompteur_1 = require("./entity/Decompteur");
const Facture_1 = require("./entity/Facture");
const Locataire_1 = require("./entity/Locataire");
const PartLocataire_1 = require("./entity/PartLocataire");
const User_1 = require("./entity/User");
require("dotenv").config();
(0, dotenv_1.config)();
exports.AppDataSource = new typeorm_1.DataSource({
    type: "mysql",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    driver: require("mysql2"),
    synchronize: true,
    logging: true,
    entities: [CompteurPrincipal_1.CompteurPrincipal, Consommation_1.Consommation, Decompteur_1.Decompteur, Facture_1.Facture, Locataire_1.Locataire, PartLocataire_1.PartLocataire, User_1.User],
    migrations: [""],
    subscribers: [],
});
//# sourceMappingURL=data-source.js.map