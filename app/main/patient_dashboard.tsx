import { LinearGradient } from "expo-linear-gradient";
import React, { useContext, useEffect, useState } from "react";
import { Dimensions, Image, ScrollView, StyleSheet, TouchableOpacity, View, RefreshControl } from "react-native";
import { Text, useTheme, Card, Avatar } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { AppSettingsContext } from "./_context";
import { COLORS } from "./_components";

const { width } = Dimensions.get("window");

const PATIENT_FEATURES = [
    { label: "My Records", icon: "folder-account", color: "#6366f1", route: "records" },
    { label: "Book Appointment", icon: "calendar-plus", color: "#10b981", route: "appointments" },
    { label: "My Prescriptions", icon: "pill", color: "#f59e0b", route: "pharmacy" },
    { label: "Billing & Statement", icon: "credit-card-outline", color: "#ef4444", route: "billing" },
];

export default function PatientDashboard({ onNavigate }: { onNavigate: (screen: string) => void }) {
    const theme = useTheme();
    const { userName } = useContext(AppSettingsContext);
    const [greeting, setGreeting] = useState("Good Morning");

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good Morning");
        else if (hour < 18) setGreeting("Good Afternoon");
        else setGreeting("Good Evening");
    }, []);

    return (
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
            <LinearGradient colors={["#0D9488", "#0F172A"]} style={styles.header}>
                <View style={styles.headerTop}>
                    <View>
                        <Text style={styles.greetingText}>{greeting},</Text>
                        <Text style={styles.userNameText}>{userName || "Patient"}</Text>
                    </View>
                    <Avatar.Text 
                      size={48} 
                      label={userName ? userName.substring(0, 1) : "P"} 
                      style={styles.avatar} 
                      color={COLORS.primary}
                    />
                </View>

                <Card style={styles.idCard}>
                    <Card.Content style={styles.idCardContent}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.idLabel}>HOSPITAL ID</Text>
                            <Text style={styles.idValue}>HOSP-2026-0421</Text>
                        </View>
                        <Image source={require('../../assets/images/hospital_logo.png')} style={styles.smallLogo} />
                    </Card.Content>
                </Card>
            </LinearGradient>

            <View style={styles.content}>
                <Text style={styles.sectionTitle}>HEALTH SERVICES</Text>
                <View style={styles.grid}>
                    {PATIENT_FEATURES.map((feature, i) => (
                        <TouchableOpacity key={i} style={styles.gridItem} onPress={() => onNavigate(feature.route)}>
                            <Card style={styles.featureCard}>
                                <Card.Content style={styles.featureContent}>
                                    <View style={[styles.iconBox, { backgroundColor: feature.color + '15' }]}>
                                        <Icon name={feature.icon as any} size={30} color={feature.color} />
                                    </View>
                                    <Text style={styles.featureLabel}>{feature.label}</Text>
                                </Card.Content>
                            </Card>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>QUICK UPDATES</Text>
                <Card style={styles.updateCard}>
                    <Card.Content style={styles.updateContent}>
                        <Icon name="information-outline" size={24} color={COLORS.primary} />
                        <Text style={styles.updateText}>Your Lab Results for CBC are now ready to view.</Text>
                    </Card.Content>
                </Card>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: COLORS.background },
    header: { height: 260, padding: 24, justifyContent: 'center', borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
    headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 20 },
    greetingText: { color: 'rgba(255,255,255,0.8)', fontSize: 16 },
    userNameText: { color: '#fff', fontSize: 26, fontWeight: 'bold' },
    avatar: { backgroundColor: '#fff' },
    
    idCard: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', elevation: 0 },
    idCardContent: { flexDirection: 'row', alignItems: 'center' },
    idLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
    idValue: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    smallLogo: { width: 40, height: 40, opacity: 0.8 },

    content: { padding: 20 },
    sectionTitle: { fontSize: 11, fontWeight: 'bold', color: COLORS.primary, letterSpacing: 2, marginBottom: 16 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    gridItem: { width: '48%', marginBottom: 16 },
    featureCard: { backgroundColor: '#fff', borderRadius: 20, elevation: 2 },
    featureContent: { alignItems: 'center', paddingVertical: 20 },
    iconBox: { width: 56, height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
    featureLabel: { fontSize: 13, fontWeight: 'bold', color: COLORS.secondary, textAlign: 'center' },
    
    updateCard: { backgroundColor: '#fff', borderRadius: 16, elevation: 1 },
    updateContent: { flexDirection: 'row', alignItems: 'center' },
    updateText: { flex: 1, marginLeft: 12, fontSize: 13, color: COLORS.slate },
});
