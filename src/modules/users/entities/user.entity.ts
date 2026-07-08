import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Objeto } from '../../objeto/entities/objeto.entity';
import { Reclamo } from '../../reclamo/entities/reclamo.entity';

@Entity()
export class User {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({
    unique: true,
  })
  email!: string;

  @Column()
  password!: string;

  @OneToMany(() => Objeto, objeto => objeto.usuario)
  objetos?: Objeto[];

  @OneToMany(() => Reclamo, reclamo => reclamo.usuario)
  reclamos?: Reclamo[];

}