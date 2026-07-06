import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Objeto } from './entities/objeto.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ObjetoService {
    private objetos:any[]=[];

    constructor(@InjectRepository(Objeto) private objetoRepository: Repository<Objeto>){}
    
    async findAll():Promise<any[]>{
        return await this.objetoRepository.find();
    }
    async create(obj:any){
        const objeto = new Objeto();
        objeto.nombre = obj.nombre;
        objeto.descripcion = obj.descripcion;
        objeto.lugar = obj.lugar;
        objeto.fecha = obj.fecha;
        objeto.contacto = obj.contacto;
        objeto.estado = obj.estado;
        objeto.imagen = obj.imagen;
        return await this.objetoRepository.save(objeto);
    }

    update(nombre:string, obj:any){
        const index = this.objetos.findIndex(existeObj => existeObj.nombre === nombre);
        if (index !== -1) {
            this.objetos[index] = obj;
            return this.objetos[index];
        }
        return null;
    }

    delete(nombre:string): any{
        const index = this.objetos.findIndex(existeObj => existeObj.nombre === nombre);
        if (index !== -1) {
            const deletedObj = this.objetos.slice(index, 1);
            return deletedObj[0];
        }
        return null;
    }
}
