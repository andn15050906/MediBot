import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MezonClient } from 'mezon-sdk';
import { setupMezonClient } from './mezon-helpers';
import { AIClient } from './ai-helper';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}

const MEZON_BOT_TIMEOUT = 5000;

if (!process.env.SPOKE_AGENT_URL)
  throw new Error('Missing SPOKE_AGENT_URL env argument!');
if (!process.env.COMMAND) throw new Error('Missing COMMAND env argument!');

(async () => {
  const aiClient = new AIClient(process.env.SPOKE_AGENT_URL!);
  await aiClient.setup();

  const mezonClient = new MezonClient({
    botId: process.env.MEZON_BOT_ID,
    token: process.env.MEZON_BOT_TOKEN,
    host: process.env.MEZON_HOST,
    port: process.env.MEZON_PORT,
    useSSL: true,
    timeout: MEZON_BOT_TIMEOUT,
  });
  setupMezonClient(mezonClient, aiClient, process.env.COMMAND!);
  bootstrap();
})();
