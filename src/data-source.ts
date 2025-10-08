import "reflect-metadata";
import { DataSource } from "typeorm";
import { config } from "dotenv";
import { CompteurPrincipal } from "./entity/CompteurPrincipal";
import { Consommation } from "./entity/Consommation";
import { Decompteur } from "./entity/Decompteur";
import { Facture } from "./entity/Facture";
import { Locataire } from "./entity/Locataire";
import { PartLocataire } from "./entity/PartLocataire";
import { User } from "./entity/User";
require("dotenv").config();

config();
export const AppDataSource = new DataSource({
    type: "mysql",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    driver: require("mysql2"),
    synchronize: true,
    logging: true,
    entities: [CompteurPrincipal, Consommation, Decompteur, Facture, Locataire, PartLocataire, User],
    migrations: [""],
    subscribers: [],
})
