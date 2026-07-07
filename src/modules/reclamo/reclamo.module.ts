import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Reclamo } from './entities/reclamo.entity';
import { ReclamoController } from './reclamo.controller';
import { ReclamoService } from './reclamo.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Reclamo]),
  ],
  controllers: [ReclamoController],
  providers: [ReclamoService],
  exports: [ReclamoService],
})
export class ReclamoModule {}