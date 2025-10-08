import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, DeleteDateColumn } from "typeorm";
import { Decompteur } from "./Decompteur";
import { PartLocataire } from "./PartLocataire";

@Entity()
export class Locataire{
    @PrimaryGeneratedColumn()
    id!: number;
    @Column()
    nom!: string;
    @Column()
    prenom!: string;
    @Column({ type: 'varchar', length: 20 })
    contact!: string;
    @OneToMany(() => Decompteur, decompteur=> decompteur.locataire, {cascade: true})
    decompteurs!: Decompteur[];
    @OneToMany(()  => PartLocataire, partlocataire => partlocataire.locataire)
    partlocataires!: PartLocataire[];
    @DeleteDateColumn({ nullable: true })
   deletedAt?: Date;

}