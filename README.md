# ScrimBot - Community Discord Bot for Scrims

Heyo! If you're coming from the IECS server, welcome! This is a little bot I've been tinkering on for the past few days because I wanted my own scrim bot that i can update and work on as i please, adding features immediately rather than having to go through the hassle of messaging the owners of some other bot on discord and waiting months for the feature to be added.

This bot is mainly for us Marvel Rivals players who want an easy way to scrim each other between seasons or even during the season for fun! Communicating through Discord is difficult sometimes, and plans can change at a moments notice.
If you think you have enough knowledge with discord and TypeScript and wanna contribute, feel free to! I know I make mistakes so any help is greatly appreciated! Shoot me a DM @joshgetsonewoman on Discord!

Oh, and if it isn't obvious, dont fucking use AI. I will know.


# Stack

Framework: [seyfert](https://seyfert.dev)
Language: TypeScript
ORM: Drizzle
DB: Postgres

If you want some help setting up lmk. I work on a Mac so my knowledge might be limited when it comes to Windows, especially setting up Docker and a Postgres instance on windows


# Ideas

- Have different settings of teams where it can be team v team, or players can accept to join a team

# Todo
- save challenger id in user db
- make sure users cant create scrims with their own team
- only owners should be able to create scrims
- /team delete
- /team leave
- /scrim info
- /scrim cancel
- add restrictions to dev commands (BEFORE OPENING TESTING)

# Known bugs
cancel button doesn't actually cancel/respond in time?
