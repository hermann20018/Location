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
exports.PartLocataire = void 0;
const typeorm_1 = require("typeorm");
const Facture_1 = require("./Facture");
const Locataire_1 = require("./Locataire");
let PartLocataire = class PartLocataire {
};
exports.PartLocataire = PartLocataire;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], PartLocataire.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "decimal", precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], PartLocataire.prototype, "montantapayer", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Facture_1.Facture, facture => facture.partlocataires),
    __metadata("design:type", Facture_1.Facture)
], PartLocataire.prototype, "facture", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Locataire_1.Locataire, locatire => locatire.partlocataires),
    __metadata("design:type", Locataire_1.Locataire)
], PartLocataire.prototype, "locataire", void 0);
exports.PartLocataire = PartLocataire = __decorate([
    (0, typeorm_1.Entity)()
], PartLocataire);
//# sourceMappingURL=PartLocataire.js.map