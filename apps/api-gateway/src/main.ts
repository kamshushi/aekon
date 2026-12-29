import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { readPort } from './port';

async function bootstrap() {
  const port = readPort(process.env.PORT);
  const app = await NestFactory.create(AppModule);
  await app.listen(port, '127.0.0.1');
  console.log(`Gateway listening at ${await app.getUrl()}/health/live`);
}

bootstrap().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
