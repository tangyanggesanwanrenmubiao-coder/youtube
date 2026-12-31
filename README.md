# YouTube Channel Helper Discord Bot

Discord bot for helping with your own YouTube channel planning.

## Commands
- /help
- /name theme
- /idea theme
- /title content
- /description theme
- /tags theme

This bot does not create YouTube accounts automatically and does not log in to YouTube. Actual YouTube channel management or uploads require Google's official OAuth authorization.

## Render
Deploy with the Blueprint at `render.yaml`. Set `DISCORD_TOKEN` in Render Environment only. Never commit the token or paste it into chat.

The bot's application ID is configured as `DISCORD_CLIENT_ID`.
