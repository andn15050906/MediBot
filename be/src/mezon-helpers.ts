import { ChannelMessage, MezonClient } from 'mezon-sdk';
import { AIResponse } from './type';
import { AIClient } from './ai-helper';

const defaultMessages = [
  //'AI server is processing your question...',
  'Creating excution plan...',
  'Executing the plan and fetching data...',
  //'Generating final answer from collected data. This may take a while...',
];

const decoder = new TextDecoder('utf-8');

export const setupMezonClient = (
  client: MezonClient,
  aiClient: AIClient,
  commandPattern: string,
) => {
  client.on('error', (error) => {
    console.error('Mezon Client Error:', error);
  });

  client.on('disconnect', (reason) => {
    console.log('Disconnected from Mezon:', reason);
  });

  client.on('ready', async () => {
    try {
      const clan = client.clans.cache.find(
        (clan) => clan.name == process.env.MEZON_CLAN_NAME,
      );
      await clan?.loadChannels();
    } catch (error) {
      console.error('Error fetching channel messages:', error);
    }
  });

  client.onChannelMessage(async (message: ChannelMessage) => {
    console.log(
      `New message from ${message.username} in channel ${message.channel_label}`,
    );
    console.log(`Content: ${message.content?.t}`);

    if (
      message.sender_id !== client.clientId &&
      message.content?.t?.startsWith(commandPattern)
    ) {
      try {
        const channel = await client.channels.fetch(message.channel_id);
        const messageContent = message.content?.t?.substring(
          commandPattern.length,
        );
        console.log(messageContent);

        aiClient.setOnMessageCallback(async (reportData) => {
          let stringReportData = reportData.toString('utf-8');
          try {
            let response: AIResponse = JSON.parse(stringReportData);
            console.log(response.data);
            if (
              response.data.report &&
              !defaultMessages.includes(response.data.report)
            ) {
              await channel.send({ t: response.data.report });
            } else if (response.data.answer) {
              await channel.send({ t: response.data.answer });
            }
          } catch (err) {
            console.log('Error: ');
            console.log(err);
          }
        });

        const payload = {
          event: 'ask-ai',
          data: {
            question: messageContent,
            history: [],
            is_first: false,
          },
        };
        aiClient.send(JSON.stringify(payload));
      } catch (error) {
        console.error('Failed to send reply:', error);
      }
    }

    if (
      message.mentions?.some((mention) => mention.user_id === client.clientId)
    ) {
      console.log('Bot was mentioned in the message!');
    }
  });

  client.login().catch((error) => {
    console.error('Login failed:', error);
  });
};
