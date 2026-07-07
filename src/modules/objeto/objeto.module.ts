import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Objeto } from './entities/objeto.entity';
import { ObjetoController } from './objeto.controller';
import { ObjetoService } from './objeto.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Objeto]),
  ],
  controllers: [ObjetoController],
  providers: [ObjetoService],
  exports: [ObjetoService],
})
export class ObjetoModule {}