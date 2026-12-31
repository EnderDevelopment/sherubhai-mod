# Sheru Bhai — Bedrock Edition Add-on

This is the Bedrock Edition version of the Sheru Bhai mod, packaged as a Bedrock add-on (behavior pack + resource pack).

## Structure

- `SheruBhai_BP/` — behavior pack: manifest, custom item definition, scripts
- `SheruBhai_RP/` — resource pack: manifest, item texture definition, lang files, texture

## Features

- **Sheru Bhai's Roar** item (`sherubhai:sheru_roar`) — use it to roar: dragon growl sound, camera shake, title for nearby players
- **Welcome message** — golden "SHERU BHAI!" title when a player spawns

## Install

1. Zip each folder separately (`SheruBhai_BP`, `SheruBhai_RP`), rename to `.mcaddon`, or zip both together as a `.mcaddon`.
2. Open the file with Minecraft Bedrock (Windows/mobile) — it imports both packs.
3. In a world, enable **both** the resource pack and the behavior pack, and enable the **Beta APIs** experiment (required for scripts).

## Getting the item

```
/give @s sherubhai:sheru_roar
```

## Texture note

`SheruBhai_RP/textures/items/sheru_roar.png` must be a 16x16 (or 32x32) **PNG**. Replace the placeholder with your lion-face art.
