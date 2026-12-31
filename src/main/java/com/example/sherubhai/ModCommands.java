package com.example.sherubhai;

import com.mojang.brigadier.Command;
import net.fabricmc.fabric.api.command.v2.CommandRegistrationCallback;
import net.minecraft.commands.Commands;
import net.minecraft.network.chat.Component;

public final class ModCommands {
    private ModCommands() {
    }

    public static void init() {
        CommandRegistrationCallback.EVENT.register((dispatcher, registryAccess, environment) ->
                dispatcher.register(Commands.literal("sheru").executes(context -> {
                    context.getSource().sendSuccess(() ->
                            Component.literal("\u00a76Sheru bhai bol raha hai: \u00a7eAapka swagat hai, bhai!"), false);
                    return Command.SINGLE_SUCCESS;
                })));
    }
}
