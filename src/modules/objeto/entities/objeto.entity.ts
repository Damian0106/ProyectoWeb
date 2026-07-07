import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Categoria } from '../../categoria/entities/categoria.entity';
import { Reclamo } from '../../reclamo/entities/reclamo.entity';
import { User } from '../../users/entities/user.entity';
import { Ubicacion } from '../../ubicacion/entities/ubicacion.entity';

@Entity()
export class Objeto {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombre!: string;

  @Column({
    type: 'text',
  })
  descripcion!: string;

  @Column()
  color!: string;

  @Column({
    default: false,
  })
  entregado!: boolean;

  @Column({
    nullable: true,
  })
  imagen!: string;

  @ManyToOne(() => Categoria, categoria => categoria.objetos)
  categoria!: Categoria;

  @ManyToOne(() => Ubicacion, ubicacion => ubicacion.objetos)
  ubicacion!: Ubicacion;

  @ManyToOne(() => User, user => user.objetos)
  usuario!: User;

  @OneToMany(() => Reclamo, reclamo => reclamo.objeto)
  reclamos!: Reclamo[];

}