import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';
import { Objeto } from '../../objeto/entities/objeto.entity';

@Entity()
export class Reclamo {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  descripcion!: string;

  @Column({
    default: 'Pendiente',
  })
  estado!: string;

  @ManyToOne(() => User, user => user.reclamos)
  usuario!: User;

  @ManyToOne(() => Objeto, objeto => objeto.reclamos)
  objeto!: Objeto;

}