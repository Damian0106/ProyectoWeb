import { Module } from '@nestjs/common';
import { ObjetoController } from './objeto.controller';
import { ObjetoService } from './objeto.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Objeto } from './entities/objeto.entity';

@Module({
  controllers: [ObjetoController],
  providers: [ObjetoService],
  imports: [TypeOrmModule.forFeature([Objeto])]
})
export class ObjetoModule {}
