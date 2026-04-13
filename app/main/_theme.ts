import { configureFonts, MD3DarkTheme, MD3LightTheme } from "react-native-paper";

const fontConfig = {
    displaySmall: {
        fontFamily: 'Orbitron',
        fontWeight: 'normal' as const,
    },
    displayMedium: {
        fontFamily: 'Orbitron',
        fontWeight: 'normal' as const,
    },
    displayLarge: {
        fontFamily: 'Orbitron',
        fontWeight: 'bold' as const,
    },
    headlineSmall: {
        fontFamily: 'Orbitron',
        fontWeight: 'normal' as const,
    },
    headlineMedium: {
        fontFamily: 'Orbitron',
        fontWeight: 'normal' as const,
    },
    headlineLarge: {
        fontFamily: 'Orbitron',
        fontWeight: 'normal' as const,
    },
    titleSmall: {
        fontFamily: 'Orbitron',
        fontWeight: 'bold' as const,
    },
    titleMedium: {
        fontFamily: 'Orbitron',
        fontWeight: 'bold' as const,
    },
    titleLarge: {
        fontFamily: 'Orbitron',
        fontWeight: 'bold' as const,
    },
    labelSmall: {
        fontFamily: 'Orbitron',
        fontWeight: 'normal' as const,
    },
    labelMedium: {
        fontFamily: 'Orbitron',
        fontWeight: 'normal' as const,
    },
    labelLarge: {
        fontFamily: 'Orbitron',
        fontWeight: 'normal' as const,
    },
    bodySmall: {
        fontFamily: 'Exo2',
        fontWeight: 'normal' as const,
    },
    bodyMedium: {
        fontFamily: 'Exo2',
        fontWeight: 'normal' as const,
    },
    bodyLarge: {
        fontFamily: 'Exo2',
        fontWeight: 'normal' as const,
    },
};

const futuristicFonts = configureFonts({ config: fontConfig });

// --- Premium Theme Definition ---
export const PremiumTheme = {
    ...MD3LightTheme,
    fonts: futuristicFonts,
    colors: {
        ...MD3LightTheme.colors,
        primary: "#0d9488", // Teal 600 - Matches Login Patient theme
        onPrimary: "#ffffff",
        primaryContainer: "#ccfbf1", // Teal 100
        onPrimaryContainer: "#134e4a", // Teal 900
        secondary: "#2dd4bf", // Teal 400
        onSecondary: "#ffffff",
        secondaryContainer: "#f0fdfa", // Teal 50
        onSecondaryContainer: "#115e59", // Teal 800
        background: "#f0fdfa", // Very light teal tint
        surface: "#ffffff",
        surfaceVariant: "#f1f5f9",
        onSurface: "#0f172a",
        onSurfaceVariant: "#475569",
        error: "#ef4444",
        errorContainer: "#fee2e2",
        onErrorContainer: "#991b1b",
        success: "#10b981",
        warning: "#f59e0b",
        outline: "#99f6e4", // Teal 200 for soft borders
        outlineVariant: "#f1f5f9",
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
    fonts: futuristicFonts,
    colors: {
        ...MD3DarkTheme.colors,
        primary: "#2dd4bf", // Teal 400 - Futuristic Cyber Teal
        onPrimary: "#0f172a",
        primaryContainer: "#134e4a", // Teal 900
        onPrimaryContainer: "#ccfbf1", // Teal 100
        secondary: "#0d9488", // Teal 600
        onSecondary: "#ffffff",
        secondaryContainer: "#115e59", // Teal 800
        onSecondaryContainer: "#f0fdfa", // Teal 50
        background: "#0F172A", // Navy Deep
        surface: "#1e293b", // Slate 800
        surfaceVariant: "#134e4a", // Dark Teal tint for surfaces
        onSurface: "#f0fdfa",
        onSurfaceVariant: "#94a3b8",
        error: "#f87171",
        errorContainer: "#991b1b",
        onErrorContainer: "#fee2e2",
        success: "#10b981",
        warning: "#fbbf24",
        outline: "#2dd4bf",
        outlineVariant: "#334155",
        elevation: {
            level1: "#1e293b",
            level2: "#1e293b",
            level3: "#334155",
            level4: "#334155",
            level5: "#334155",
        }
    },
    roundness: 16,
};

export default function Dummy() { return null; }