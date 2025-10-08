"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = require("../entity/User");
const data_source_1 = require("../data-source");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const userRepository = data_source_1.AppDataSource.getRepository(User_1.User);
const JWT_SECRET = process.env.JWT_SECRET;
const register = async (req, res) => {
    const { nomProprietaire, email, password } = req.body;
    if (!nomProprietaire || !email || !password) {
        return res.status(400).json({ message: "Veuillez renseigner les champs" });
    }
    try {
        const hashedPassword = await bcryptjs_1.default.hash(password, 12);
        const userRep = data_source_1.AppDataSource.getRepository(User_1.User);
        const user = userRep.create({ nomProprietaire, email, password: hashedPassword });
        await userRep.save(user);
        res.status(201).json({ message: "Utilisateur créé" });
    }
    catch (err) {
        if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({ message: "Cet email est déjà utilisé" });
        }
        res.status(500).json({ message: "Erreur lors de la création", error: err.message });
    }
};
exports.register = register;
const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email et mot de passe sont requis" });
    }
    try {
        const userRepo = data_source_1.AppDataSource.getRepository(User_1.User);
        const user = await userRepo.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ message: "Email ou mot de passe incorrect" });
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Email ou mot de passe incorrect" });
        }
        const token = jsonwebtoken_1.default.sign({
            id: user.id, email: user.email, role: user.role
        }, JWT_SECRET);
        res.status(200).json({ message: "Connexion réussie", token, user: { id: user.id, nomProprietaire: user.nomProprietaire, email: user.email, role: user.role } });
    }
    catch (err) {
        res.status(500).json({ message: "Erreur lors de la connexion", error: err.message });
    }
};
exports.login = login;
//# sourceMappingURL=user.controller.js.map