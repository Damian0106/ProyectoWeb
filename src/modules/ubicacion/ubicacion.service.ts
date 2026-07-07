import { Injectable } from '@nestjs/common';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Ubicacion } from './entities/ubicacion.entity';

@Injectable()
export class UbicacionService {

  constructor(@InjectRepository(Ubicacion) private ubicacionRepository: typeof Ubicacion) {}
  create(createUbicacionDto: CreateUbicacionDto) {
    return 'This action adds a new ubicacion';
  }

  findAll() {
    return `This action returns all ubicacion`;
  }

  findOne(id: number) {
    return `This action returns a #${id} ubicacion`;
  }

  update(id: number, updateUbicacionDto: UpdateUbicacionDto) {
    return `This action updates a #${id} ubicacion`;
  }

  remove(id: number) {
    return `This action removes a #${id} ubicacion`;
  }
}
