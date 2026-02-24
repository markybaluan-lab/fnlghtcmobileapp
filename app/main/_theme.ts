
import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";

// --- Premium Theme Definition ---
export const PremiumTheme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: "#0f172a", // Slate 900
        onPrimary: "#ffffff",
        primaryContainer: "#334155", // Slate 700
        onPrimaryContainer: "#f1f5f9", // Slate 100
        secondary: "#0d9488", // Teal 600
        onSecondary: "#ffffff",
        secondaryContainer: "#99f6e4", // Teal 200
        onSecondaryContainer: "#115e59", // Teal 800
        background: "#f8fafc", // Slate 50
        surface: "#ffffff",
        surfaceVariant: "#f1f5f9",
        onSurface: "#0f172a",
        error: "#ef4444",
        elevation: {
            level1: "#ffffff",
            level2: "#f8fafc",
            level3: "#f1f5f9",
            level4: "#f1f5f9",
            level5: "#f1f5f9",
        }
    },
    roundness: 16,
};

export const DarkPremiumTheme = {
    ...MD3DarkTheme,
    colors: {
        ...MD3DarkTheme.colors,
        primary: "#94a3b8", // Slate 400
        background: "#0f172a", // Slate 900
        surface: "#1e293b", // Slate 800
        surfaceVariant: "#334155",
    },
    roundness: 16,
};
