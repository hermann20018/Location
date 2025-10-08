"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Facture = void 0;
const typeorm_1 = require("typeorm");
const CompteurPrincipal_1 = require("./CompteurPrincipal");
const Consommation_1 = require("./Consommation");
const PartLocataire_1 = require("./PartLocataire");
let Facture = class Facture {
};
exports.Facture = Facture;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Facture.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "date", nullable: false }),
    __metadata("design:type", Date)
], Facture.prototype, "dateFacture", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "date", nullable: false }),
    __metadata("design:type", Date)
], Facture.prototype, "dateFin", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "date", nullable: false }),
    __metadata("design:type", Date)
], Facture.prototype, "mois", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int" }),
    __metadata("design:type", Number)
], Facture.prototype, "montantFacture", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "decimal", precision: 5, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Facture.prototype, "fraisTransaction", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => CompteurPrincipal_1.CompteurPrincipal, compteur => compteur.factures),
    __metadata("design:type", CompteurPrincipal_1.CompteurPrincipal)
], Facture.prototype, "compteur", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Consommation_1.Consommation, consommation => consommation.facture),
    __metadata("design:type", Array)
], Facture.prototype, "consommations", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => PartLocataire_1.PartLocataire, partlocataire => partlocataire.facture),
    __metadata("design:type", Array)
], Facture.prototype, "partlocataires", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ nullable: true }),
    __metadata("design:type", Date)
], Facture.prototype, "deletedAt", void 0);
exports.Facture = Facture = __decorate([
    (0, typeorm_1.Entity)()
], Facture);
//# sourceMappingURL=Facture.js.map