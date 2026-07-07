import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Objeto } from '../../objeto/entities/objeto.entity';

@Entity()
export class Ubicacion {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombre!: string;

  @OneToMany(() => Objeto, objeto => objeto.ubicacion)
  objetos!: Objeto[];

}