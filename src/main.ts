// ==========================================================
//? Importing 
// ==========================================================
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// for swagger
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { HttpExceptionFilter } from './common/filters/http-exception.filter';

// ==========================================================

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new HttpExceptionFilter());

  const config = new DocumentBuilder()
    .setTitle('Users APIs (Nest project)')
    .setDescription('Users APIs description')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('/apis', app, document);


  await app.listen(process.env.PORT ?? 3000);

}
bootstrap();
