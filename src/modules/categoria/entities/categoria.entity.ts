import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Objeto } from '../../objeto/entities/objeto.entity';

@Entity()
export class Categoria {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombre!: string;

  @Column()
  descripcion!: string;

  @OneToMany(() => Objeto, objeto => objeto.categoria)
  objetos!: Objeto[];

}