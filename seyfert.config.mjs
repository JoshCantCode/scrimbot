import { config } from 'seyfert';

export default config.bot({
  token: process.env.BOT_TOKEN ?? '',
  debug: true,
  intents: ['Guilds'],
  locations: {
    base: 'dist',
    commands: 'commands',
    components: 'components'
    //events: 'events'
  }
});
