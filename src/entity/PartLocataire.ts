import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne} from "typeorm";
import { Facture } from "./Facture";
import { Locataire } from "./Locataire";

@Entity()
export class PartLocataire {
    @PrimaryGeneratedColumn()
    id!: number;
    @Column({type: "decimal", precision: 10, scale: 2})
    montantapayer!: number;
    @ManyToOne(() => Facture, facture=> facture.partlocataires)
    facture!: Facture;
    @ManyToOne(()  => Locataire, locatire=> locatire.partlocataires)
    locataire!: Locataire;
}