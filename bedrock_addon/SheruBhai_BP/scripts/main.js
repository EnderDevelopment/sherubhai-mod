import { world, system } from "@minecraft/server";

// Roar when the player uses the Sheru Roar item
world.afterEvents.itemUse.subscribe((event) => {
  const { source: player, itemStack } = event;
  if (!player || itemStack?.typeId !== "sherubhai:sheru_roar") return;

  player.dimension.playSound("mob.enderdragon.growl", player.location, {
    volume: 3.0,
    pitch: 0.8,
  });

  // Shake nearby players' screens a bit for the roar effect
  player.runCommand(`camerashake add @a[r=20] 0.4 0.6 positional`);

  player.onScreenDisplay.setActionBar("§6Sheru bhai ne dahad maari! 🦁");

  // Show a roar title to nearby players
  for (const p of player.dimension.getPlayers({ location: player.location, maxDistance: 20 })) {
    p.onScreenDisplay.setTitle("§e§lSHERU BHAI!", {
      stayDuration: 30,
      fadeInDuration: 3,
      fadeOutDuration: 5,
      subtitle: "§6DAHAD!",
    });
  }
});

// Welcome message on join
world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  if (!initialSpawn) return;
  system.runTimeout(() => {
    player.onScreenDisplay.setTitle("§6§lSHERU BHAI!", {
      stayDuration: 40,
      fadeInDuration: 5,
      fadeOutDuration: 10,
      subtitle: "§eDahad ke saath swagat hai, bhai!",
    });
  }, 40);
});
