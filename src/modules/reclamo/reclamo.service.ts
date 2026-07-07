import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Reclamo } from './entities/reclamo.entity';
import { CreateReclamoDto } from './dto/create-reclamo.dto';
import { UpdateReclamoDto } from './dto/update-reclamo.dto';

@Injectable()
export class ReclamoService {

  constructor(
    @InjectRepository(Reclamo)
    private readonly reclamoRepository: Repository<Reclamo>,
  ) {}

  create(createReclamoDto: CreateReclamoDto) {
    const reclamo = this.reclamoRepository.create(createReclamoDto);
    return this.reclamoRepository.save(reclamo);
  }

  findAll() {
    return this.reclamoRepository.find();
  }

  findOne(id: number) {
    return this.reclamoRepository.findOne({
      where: { id },
    });
  }

  async update(id: number, updateReclamoDto: UpdateReclamoDto) {
    await this.reclamoRepository.update(id, updateReclamoDto);

    return this.findOne(id);
  }

  async remove(id: number) {
    await this.reclamoRepository.delete(id);

    return {
      message: 'Reclamo eliminado correctamente',
    };
  }
}