import { config } from 'seyfert';

export default config.bot({
  token: process.env.BOT_TOKEN ?? '',
  debug: true,
  port: 4444,
  intents: ['Guilds'],
  locations: {
    base: 'dist',
    commands: 'commands',
    //events: 'events'
  }
});
