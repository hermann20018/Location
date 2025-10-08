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
exports.Locataire = void 0;
const typeorm_1 = require("typeorm");
const Decompteur_1 = require("./Decompteur");
const PartLocataire_1 = require("./PartLocataire");
let Locataire = class Locataire {
};
exports.Locataire = Locataire;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Locataire.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Locataire.prototype, "nom", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Locataire.prototype, "prenom", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], Locataire.prototype, "contact", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Decompteur_1.Decompteur, decompteur => decompteur.locataire, { cascade: true }),
    __metadata("design:type", Array)
], Locataire.prototype, "decompteurs", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => PartLocataire_1.PartLocataire, partlocataire => partlocataire.locataire),
    __metadata("design:type", Array)
], Locataire.prototype, "partlocataires", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ nullable: true }),
    __metadata("design:type", Date)
], Locataire.prototype, "deletedAt", void 0);
exports.Locataire = Locataire = __decorate([
    (0, typeorm_1.Entity)()
], Locataire);
//# sourceMappingURL=Locataire.js.map