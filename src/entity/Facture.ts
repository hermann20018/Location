import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, DeleteDateColumn } from "typeorm";
import { CompteurPrincipal } from "./CompteurPrincipal";
import { Consommation } from "./Consommation";
import { PartLocataire } from "./PartLocataire";


@Entity()
export class Facture{
    @PrimaryGeneratedColumn()
    id!: number;
    @Column({type: "date", nullable: false})
    dateFacture!: Date;
    @Column({type: "date", nullable: false})
    dateFin!: Date;
    @Column({type: "date", nullable: false})
    mois!: Date;
    @Column({type: "int"})
    montantFacture!: number;
    @Column({ type: "decimal", precision: 5, scale: 2, nullable: true })
    fraisTransaction!: number;
    @ManyToOne(()=> CompteurPrincipal, compteur=> compteur.factures)
    compteur!: CompteurPrincipal;
    @OneToMany(()=> Consommation, consommation=> consommation.facture)
    consommations!: Consommation[];
    @OneToMany(()  => PartLocataire, partlocataire => partlocataire.facture)
    partlocataires!: PartLocataire[];
   @DeleteDateColumn({ nullable: true })
   deletedAt?: Date;
}