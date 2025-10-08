import { Entity, PrimaryGeneratedColumn, Column, OneToMany, DeleteDateColumn, ManyToMany, ManyToOne } from "typeorm";
import { Decompteur } from "./Decompteur";
import { Facture } from "./Facture";
import { User } from "./User";

@Entity()
export class CompteurPrincipal{
    @PrimaryGeneratedColumn()
    id!: number;
    @Column({type: "bigint"})
    numCompteur!: string;
    @OneToMany(() => Decompteur, decompteur => decompteur.compteur)
    decompteurs!: Decompteur[];
    @OneToMany(() => Facture, facture=> facture.compteur)
    factures!: Facture[];
    @ManyToOne(()=> User, user=> user.compteurs)
    user!: User;
    @DeleteDateColumn({ nullable: true })
    deletedAt?: Date;
}