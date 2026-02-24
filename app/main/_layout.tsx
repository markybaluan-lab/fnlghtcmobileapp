
import { Stack } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import { Provider as PaperProvider } from "react-native-paper";
import { AppSettingsContext, UserRole } from "./_context";
import { DarkPremiumTheme, PremiumTheme } from "./_theme";

export default function MainLayout() {
    const [isDarkTheme, setIsDarkTheme] = useState(false);
    const [userRole, setUserRole] = useState<UserRole>("Doctor");
    const [notificationSettings, setNotificationSettings] = useState({
        newAdmissions: true,
        criticalAlerts: true,
        systemUpdates: false,
    });

    const toggleTheme = useCallback(() => {
        setIsDarkTheme((dark) => !dark);
    }, []);

    const setNotificationSetting = useCallback((key: string, value: boolean) => {
        setNotificationSettings((settings) => ({ ...settings, [key]: value }));
    }, []);

    const theme = isDarkTheme ? DarkPremiumTheme : PremiumTheme;

    const settingsValue = useMemo(
        () => ({
            isDarkTheme,
            toggleTheme,
            notificationSettings,
            setNotificationSetting,
            userRole,
            setUserRole,
        }),
        [isDarkTheme, toggleTheme, notificationSettings, setNotificationSetting, userRole, setUserRole],
    );

    return (
        <AppSettingsContext.Provider value={settingsValue}>
            <PaperProvider theme={theme}>
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="index" />
                    <Stack.Screen name="appointments" />
                    <Stack.Screen name="records" />
                    <Stack.Screen name="labs" />
                    <Stack.Screen name="referrals" />
                </Stack>
            </PaperProvider>
        </AppSettingsContext.Provider>
    );
}
