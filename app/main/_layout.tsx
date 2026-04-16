
import { Stack } from "expo-router";
import * as SecureStore from 'expo-secure-store';
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Platform } from "react-native";
import { Provider as PaperProvider } from "react-native-paper";
import { AppSettingsContext, UserRole } from "./_context";
import { DarkPremiumTheme, PremiumTheme } from "./_theme";

export default function MainLayout() {
    const [isDarkTheme, setIsDarkTheme] = useState(false);
    const [userRole, setUserRole] = useState<UserRole>("Patient");
    const [userName, setUserName] = useState("User");
    const [userId, setUserId] = useState("");
    const [notificationSettings, setNotificationSettings] = useState({
        newAdmissions: true,
        criticalAlerts: true,
        systemUpdates: false,
    });

    useEffect(() => {
        const loadUserData = async () => {
            try {
                let userDataStr = null;
                if (Platform.OS === 'web') {
                    userDataStr = localStorage.getItem('userData');
                } else {
                    userDataStr = await SecureStore.getItemAsync('userData');
                }

                if (userDataStr) {
                    const userData = JSON.parse(userDataStr);
                    // Extract first name or fallback to full name/name
                    const fullName = userData['first name'] || userData.firstname || userData.first_name || userData.name || "User";
                    const firstName = fullName.trim().split(' ')[0];
                    setUserName(firstName);
                    setUserId(userData.id || userData.userId || "");

                    if (userData.role) {
                        setUserRole(userData.role.charAt(0).toUpperCase() + userData.role.slice(1).toLowerCase() as UserRole);
                    }
                }
            } catch (error) {
                console.error("Error loading user data:", error);
            }
        };

        loadUserData();
    }, []);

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
            userName,
            setUserName,
            userId,
            setUserId,
        }),
        [isDarkTheme, toggleTheme, notificationSettings, setNotificationSetting, userRole, setUserRole, userName, setUserName, userId, setUserId],
    );

    return (
        <AppSettingsContext.Provider value={settingsValue}>
            <PaperProvider theme={theme}>
                <Stack screenOptions={{
                    headerShown: false,
                    animation: 'slide_from_right',
                    gestureEnabled: true,
                    gestureDirection: 'horizontal'
                }}>
                    <Stack.Screen name="index" />
                    <Stack.Screen name="appointments" />
                    <Stack.Screen name="records" />
                    <Stack.Screen name="labs" />
                    <Stack.Screen name="referrals" />
                    <Stack.Screen name="pharmacy" />
                    <Stack.Screen name="admissions" />
                    <Stack.Screen name="billing" />
                </Stack>
            </PaperProvider>
        </AppSettingsContext.Provider>
    );
}
