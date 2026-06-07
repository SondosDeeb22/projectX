// ==========================================================
//? Importing 
// ==========================================================
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// for swagger
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

//filters
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { AllExceptionsFilter } from './common/filters/all-exception.filter';

import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';


// ==========================================================

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // using cookie parser ---------------------------------
  app.use(cookieParser());

  // global exception filters -----------------------------
  app.useGlobalFilters(new AllExceptionsFilter(), new HttpExceptionFilter());

  // global validation pipe for input -----------------------------
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,// Automatically strips out body properties that do not exist in the DTO
      transform: true, // Automatically transforms payloads to match the DTO types
    }),
  );

  // --------------------------------------------
  const config = new DocumentBuilder()
    .setTitle('Users APIs (Nest project)')
    .setDescription('Users APIs description')
    .setVersion('1.0')
    .build();

  // swagger setup ------------------------------------
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/apis', app, document);


  await app.listen(process.env.PORT ?? 3000);

}
bootstrap();
