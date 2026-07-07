import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ObjetoModule } from './modules/objeto/objeto.module';
import {TypeOrmModule} from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from './config/config.module';
import { CategoriaModule } from './modules/categoria/categoria.module';
import { UbicacionModule } from './modules/ubicacion/ubicacion.module';
import { ReclamoModule } from './modules/reclamo/reclamo.module';

@Module({
  imports: [
    DatabaseModule,
    ConfigModule,
    AuthModule,
    UsersModule,
    ObjetoModule,
    CategoriaModule,
    UbicacionModule,
    ReclamoModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
