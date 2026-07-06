import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Objeto {
    @PrimaryGeneratedColumn()
    id!: number;
    @Column()
    nombre!: string;
    @Column()
    descripcion!: string;
    @Column()
    lugar!:string;
    @Column()
    fecha!:string;
    @Column()
    contacto!:string;
    @Column()
    estado!:string;
    @Column()
    imagen!:string;



}