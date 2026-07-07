import { Controller,Get,Post,Body,Patch,Param,Delete,} from '@nestjs/common';

import { ObjetoService } from './objeto.service';
import { CreateObjetoDto } from './dto/create-objeto.dto';
import { UpdateObjetoDto } from './dto/update-objeto.dto';

@Controller('objetos')
export class ObjetoController {

  constructor(private readonly objetoService: ObjetoService) {}

  @Post()
  create(@Body() createObjetoDto: CreateObjetoDto) {
    return this.objetoService.create(createObjetoDto);
  }

  @Get()
  findAll() {
    return this.objetoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.objetoService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateObjetoDto: UpdateObjetoDto,
  ) {
    return this.objetoService.update(+id, updateObjetoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.objetoService.remove(+id);
  }
}