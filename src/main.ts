import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //class validator
  app.useGlobalPipes(new ValidationPipe());
    disableErrorMessages: true
    whitelist: true
    forbidNonWhitelisted: true

  //swagger
  const config= new DocumentBuilder()
    .setTitle('Objeto API')
    .setDescription('API para gestionar objetos perdidos')
    .setVersion('1.0')
    .addTag('objetos')
    .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}
bootstrap();
