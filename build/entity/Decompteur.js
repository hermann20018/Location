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
exports.Decompteur = void 0;
const typeorm_1 = require("typeorm");
const CompteurPrincipal_1 = require("./CompteurPrincipal");
const Locataire_1 = require("./Locataire");
const Consommation_1 = require("./Consommation");
let Decompteur = class Decompteur {
};
exports.Decompteur = Decompteur;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Decompteur.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "bigint" }),
    __metadata("design:type", String)
], Decompteur.prototype, "numDecompteur", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => CompteurPrincipal_1.CompteurPrincipal, compteur => compteur.decompteurs),
    __metadata("design:type", CompteurPrincipal_1.CompteurPrincipal)
], Decompteur.prototype, "compteur", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Locataire_1.Locataire, (locataire) => locataire.decompteurs, { nullable: true }),
    __metadata("design:type", Locataire_1.Locataire)
], Decompteur.prototype, "locataire", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Consommation_1.Consommation, consommation => consommation.decompteur, { cascade: true }),
    __metadata("design:type", Array)
], Decompteur.prototype, "consommations", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ nullable: true }),
    __metadata("design:type", Date)
], Decompteur.prototype, "deletedAt", void 0);
exports.Decompteur = Decompteur = __decorate([
    (0, typeorm_1.Entity)()
], Decompteur);
//# sourceMappingURL=Decompteur.js.map