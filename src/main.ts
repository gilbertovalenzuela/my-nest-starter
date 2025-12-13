import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
  app.setGlobalPrefix('api/v1');
  Logger.log(`Application listening on port ${process.env.PORT ?? 3000}`);
}
void bootstrap();
