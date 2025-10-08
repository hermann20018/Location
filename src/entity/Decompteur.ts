import { Entity, PrimaryGeneratedColumn, Column,ManyToOne, OneToMany, DeleteDateColumn } from "typeorm";
import { CompteurPrincipal } from "./CompteurPrincipal";
import { Locataire } from "./Locataire";
import { Consommation } from "./Consommation";

@Entity()
export class Decompteur{
    @PrimaryGeneratedColumn()
    id!: number;
    @Column({type: "bigint"})
    numDecompteur!:string;
    @ManyToOne(() => CompteurPrincipal, compteur=> compteur.decompteurs)
    compteur!: CompteurPrincipal;
    @ManyToOne(() => Locataire, (locataire)=> locataire.decompteurs, {nullable: true})
    locataire!: Locataire;
    @OneToMany(()=> Consommation, consommation=> consommation.decompteur, {cascade: true})
    consommations!: Consommation[];
    @DeleteDateColumn({ nullable: true })
    deletedAt?: Date;
}