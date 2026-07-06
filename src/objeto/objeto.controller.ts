import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ObjetoService } from './objeto.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateObjetoDto } from './dto/create-objeto.dto';

@ApiTags('CRUD de objetos')
@Controller('objeto')
export class ObjetoController {

    constructor(private objetoService:ObjetoService){}

    @ApiOperation({summary: 'Listar todos los objetos perdidos'})
    @ApiResponse({status: 200, description: 'Retorna la lista de objetos'})
    @Get()
    funListar(){
        let objetos = this.objetoService.findAll();
        return objetos;
    }

    @ApiOperation({summary: 'Crear un nuevo objeto perdido'})
    @ApiResponse({status: 200, description: 'Retorna el objeto creado'})
    @Post()
    funGuardar(@Body()obj:CreateObjetoDto){
        let respuesta = this.objetoService.create(obj);
        return respuesta;
    }

    @ApiOperation({summary: 'Obtener un objeto por su ID'})
    @ApiResponse({status: 200, description: 'Retorna el objeto solicitado'})
    @Get(':id')
    funObtener(@Param('id') id){
        return "Mostrando el " +id
    }

    @ApiOperation({summary: 'Actualizar un objeto por su ID'})
    @ApiResponse({status: 200, description: 'Retorna el objeto actualizado'})
    @Put(':id')
    funActualizar(@Param('id') id, @Body()obj){
        return this.objetoService.update(id, obj);
    }

    @ApiOperation({summary: 'Eliminar un objeto por su ID'})
    @ApiResponse({status: 200, description: 'Retorna el objeto eliminado'})
    @Delete(':id')
    funEliminar(@Param('id') id){
        return this.objetoService.delete(id);
    }
}
