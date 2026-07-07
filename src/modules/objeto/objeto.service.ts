import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Objeto } from './entities/objeto.entity';
import { CreateObjetoDto } from './dto/create-objeto.dto';
import { UpdateObjetoDto } from './/dto/update-objeto.dto';

@Injectable()
export class ObjetoService {

  constructor(
    @InjectRepository(Objeto)
    private readonly objetoRepository: Repository<Objeto>,
  ) {}

  create(createObjetoDto: CreateObjetoDto) {
    const objeto = this.objetoRepository.create(createObjetoDto);
    return this.objetoRepository.save(objeto);
  }

  findAll() {
    return this.objetoRepository.find();
  }

  findOne(id: number) {
    return this.objetoRepository.findOne({
      where: { id },
    });
  }

  async update(id: number, updateObjetoDto: UpdateObjetoDto) {
    await this.objetoRepository.update(id, updateObjetoDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.objetoRepository.delete(id);

    return {
      message: 'Objeto eliminado correctamente',
    };
  }

}