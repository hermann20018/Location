import {Entity, PrimaryGeneratedColumn, Column, OneToMany} from "typeorm";
import { CompteurPrincipal } from "./CompteurPrincipal";

@Entity()
export class User{
    @PrimaryGeneratedColumn()
    id!: number;
    @Column()
    nomProprietaire!: string;
    @Column({ unique: true})
    email!: string;
    @Column()
    password!: string;
    @Column({default: "proprietaire"})
    role!: string;
    @OneToMany(()=> CompteurPrincipal, compteur => compteur.user)
    compteurs!: CompteurPrincipal[];
}
