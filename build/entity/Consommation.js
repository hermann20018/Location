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
exports.Consommation = void 0;
const typeorm_1 = require("typeorm");
const Decompteur_1 = require("./Decompteur");
const Facture_1 = require("./Facture");
let Consommation = class Consommation {
};
exports.Consommation = Consommation;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Consommation.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float" }),
    __metadata("design:type", Number)
], Consommation.prototype, "index", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float" }),
    __metadata("design:type", Number)
], Consommation.prototype, "nouveauIndex", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Decompteur_1.Decompteur, decompteur => decompteur.consommations),
    __metadata("design:type", Decompteur_1.Decompteur)
], Consommation.prototype, "decompteur", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Consommation.prototype, "decompteurId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Facture_1.Facture, facture => facture.consommations),
    __metadata("design:type", Facture_1.Facture)
], Consommation.prototype, "facture", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Consommation.prototype, "factureId", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ nullable: true }),
    __metadata("design:type", Date)
], Consommation.prototype, "deletedAt", void 0);
exports.Consommation = Consommation = __decorate([
    (0, typeorm_1.Entity)()
], Consommation);
//# sourceMappingURL=Consommation.js.map