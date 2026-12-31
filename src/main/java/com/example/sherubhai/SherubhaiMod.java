package com.example.sherubhai;

import net.fabricmc.api.ModInitializer;

public class SherubhaiMod implements ModInitializer {
    public static final String MOD_ID = "sherubhai";

    @Override
    public void onInitialize() {
        ModItems.init();
        ModCommands.init();
        ModEvents.init();
    }
}
