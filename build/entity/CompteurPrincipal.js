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
exports.CompteurPrincipal = void 0;
const typeorm_1 = require("typeorm");
const Decompteur_1 = require("./Decompteur");
const Facture_1 = require("./Facture");
const User_1 = require("./User");
let CompteurPrincipal = class CompteurPrincipal {
};
exports.CompteurPrincipal = CompteurPrincipal;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], CompteurPrincipal.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "bigint" }),
    __metadata("design:type", String)
], CompteurPrincipal.prototype, "numCompteur", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Decompteur_1.Decompteur, decompteur => decompteur.compteur),
    __metadata("design:type", Array)
], CompteurPrincipal.prototype, "decompteurs", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Facture_1.Facture, facture => facture.compteur),
    __metadata("design:type", Array)
], CompteurPrincipal.prototype, "factures", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => User_1.User, user => user.compteurs),
    __metadata("design:type", User_1.User)
], CompteurPrincipal.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ nullable: true }),
    __metadata("design:type", Date)
], CompteurPrincipal.prototype, "deletedAt", void 0);
exports.CompteurPrincipal = CompteurPrincipal = __decorate([
    (0, typeorm_1.Entity)()
], CompteurPrincipal);
//# sourceMappingURL=CompteurPrincipal.js.map