# Sheru Bhai — Minecraft Mod

Sheru Bhai is a fun Minecraft mod for both Java Edition (Fabric loader) and Bedrock Edition (add-on) that brings a golden lion-themed roar to your game. It adds a custom item, **Sheru Bhai's Roar**, which plays a mighty dragon-growl roar sound with a camera shake effect and shows a "SHERU BHAI!" title to nearby players, plus a golden welcome message that greets players when they join or spawn. The Java version also includes a `/sheru` command for a friendly chat greeting.

## Install

### Java Edition (Fabric)

1. Install the Fabric Loader for Minecraft 1.21.11 (or compatible ~1.21.x version) and Java 21+.
2. Download and place the Fabric API mod in your `mods` folder (required dependency).
3. Place the Sheru Bhai mod `.jar` in your `mods` folder.
4. Launch Minecraft with the Fabric profile.

### Bedrock Edition (Add-on)

1. Zip the `SheruBhai_BP` and `SheruBhai_RP` folders together (or separately) and rename the file to `.mcaddon`.
2. Open the file with Minecraft Bedrock (Windows or mobile) to import both packs.
3. In your world settings, enable **both** the resource pack and the behavior pack.
4. Enable the **Beta APIs** experiment (required for the scripts).

## Use

### Java Edition

- Get the item: `/give @s sherubhai:sheru_roar` — it is also found in the Ingredients creative tab.
- Right-click with **Sheru Bhai's Roar** to roar: a dragon growl plays (2x volume, low pitch) and the item goes on a 3-second cooldown, with an action bar message.
- Run `/sheru` to receive a golden welcome message in chat.
- On joining a server, you get a "Sheru bhai: Welcome bhai!" chat message.

### Bedrock Edition

- Get the item: `/give @s sherubhai:sheru_roar`
- Use the item to roar: dragon growl sound, camera shake for all players within 20 blocks, action bar message, and a "SHERU BHAI! — DAHAD!" title for nearby players. The item has a 5-second cooldown.
- On first spawn, players see a golden "SHERU BHAI!" welcome title.

### Texture note (Bedrock)

`SheruBhai_RP/textures/items/sheru_roar.png` must be a 16x16 or 32x32 PNG. Replace the placeholder with your own lion-face art.

---

More Minecraft mod projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/12d43975-2b21-4986-835b-546ab6724f1e?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=12d43975-2b21-4986-835b-546ab6724f1e
