import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { Dimensions, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Avatar, Button, Card, List, Text, useTheme } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { AppSettingsContext } from "./_context";
import PatientDashboard from "./patient_dashboard";
import ProfileScreen from "./profile";
import AppointmentsScreen from "./appointments";
import RecordsScreen from "./records";
import { COLORS } from "./_components";

const screenWidth = Dimensions.get("window").width;

export default function AppContent() {
    const theme = useTheme();
    const router = useRouter();
    const { userRole, userName } = useContext(AppSettingsContext);
    const [index, setIndex] = useState(0);

    const routes = [
        { key: "home", title: "Home", icon: "home", focusedIcon: "home" },
        { key: "records", title: "Records", icon: "folder-outline", focusedIcon: "folder" },
        { key: "appointments", title: "Schedule", icon: "calendar-outline", focusedIcon: "calendar" },
        { key: "profile", title: "Account", icon: "account-outline", focusedIcon: "account" },
    ];

    const renderScene = () => {
        switch (routes[index].key) {
            case "home": return <PatientDashboard onNavigate={(screen) => handleNavigate(screen)} />;
            case "records": return <RecordsScreen />;
            case "appointments": return <AppointmentsScreen />;
            case "profile": return <ProfileScreen />;
            default: return <PatientDashboard onNavigate={(screen) => handleNavigate(screen)} />;
        }
    };

    const handleNavigate = (key: string) => {
        const foundIndex = routes.findIndex(r => r.key === key);
        if (foundIndex !== -1) {
            setIndex(foundIndex);
        } else {
            // Some keys might be deeper routes not in the tab bar
            console.log("Navigating to deeper route:", key);
        }
    };

    return (
        <View style={styles.container}>
            <View style={{ flex: 1 }}>
                {renderScene()}
            </View>

            {/* --- Stable Bottom Navigation --- */}
            <View style={styles.tabBar}>
                {routes.map((route, i) => {
                    const isFocused = index === i;
                    return (
                        <TouchableOpacity 
                            key={route.key} 
                            style={styles.tabItem} 
                            onPress={() => setIndex(i)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.iconBox, isFocused && { backgroundColor: COLORS.primary + '15' }]}>
                                <Icon 
                                    name={isFocused ? route.focusedIcon : route.icon} 
                                    size={24} 
                                    color={isFocused ? COLORS.primary : COLORS.slate} 
                                />
                            </View>
                            <Text style={[styles.tabLabel, { color: isFocused ? COLORS.primary : COLORS.slate, fontWeight: isFocused ? 'bold' : '500' }]}>
                                {route.title}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    tabBar: { 
        flexDirection: 'row', 
        height: 70, 
        backgroundColor: '#fff', 
        borderTopWidth: 1, 
        borderTopColor: '#f1f5f9',
        paddingBottom: 10,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10
    },
    tabItem: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    iconBox: { width: 50, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 2 },
    tabLabel: { fontSize: 10, marginTop: 2 },
});
