import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, DeleteDateColumn } from "typeorm";
import { Decompteur } from "./Decompteur";
import { Facture } from "./Facture";

@Entity()
export class Consommation{
    @PrimaryGeneratedColumn()
    id!: number;
    @Column({type: "float" })
    index!: number;
    @Column({type: "float" })
    nouveauIndex!: number;
    @ManyToOne(()=> Decompteur, decompteur=> decompteur.consommations)
    decompteur!: Decompteur;
    @Column()
    decompteurId!: number;
    @ManyToOne(()=> Facture, facture=> facture.consommations)
    facture!: Facture;
    @Column()
    factureId!: number; 
    @DeleteDateColumn({ nullable: true })
    deletedAt?: Date;

}