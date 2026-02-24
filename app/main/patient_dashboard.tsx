import React from "react";
import { Dimensions, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Avatar, Text, useTheme } from "react-native-paper";
import Animated, { FadeInDown } from "react-native-reanimated";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { AnimatedView } from "./_components";

const { width } = Dimensions.get("window");

const PATIENT_FEATURES = [
    { label: "Patient Records", icon: "folder-account", color: "#2563EB", route: "records" },
    { label: "Appointments", icon: "calendar-clock", color: "#10B981", route: "appointments" },
    { label: "Laboratory Results", icon: "flask", color: "#8B5CF6", route: "labs" },
    { label: "Billing & Payments", icon: "receipt", color: "#F59E0B", route: "billing" },
    { label: "Admissions", icon: "hospital-building", color: "#EC4899", route: "admissions" },
    { label: "Pharmacy", icon: "pill", color: "#14B8A6", route: "pharmacy" },
    { label: "Reports", icon: "file-chart", color: "#6366F1", route: "reports" },
    { label: "Staff Directory", icon: "doctor", color: "#3B82F6", route: "doctors" },
];

export const PatientDashboard = ({
    onNavigate,
}: {
    onNavigate: (screen: string) => void;
}) => {
    const theme = useTheme();

    return (
        <ScrollView
            contentContainerStyle={[styles.container, { paddingBottom: 120 }]}
            showsVerticalScrollIndicator={false}
        >
            {/* --- Header Section --- */}
            <AnimatedView from="left" style={styles.headerContainer}>
                <View style={styles.headerContent}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Icon name="hospital-marker" size={32} color={theme.colors.primary} style={{ marginRight: 12 }} />
                        <View>
                            <Text
                                variant="titleMedium"
                                style={[styles.greetingText, { color: theme.colors.onSurface }]}
                            >
                                Good Morning,
                            </Text>
                            <Text
                                variant="headlineMedium"
                                style={[styles.patientName, { color: "#0F172A" }]} // Deep Navy Blue
                            >
                                Dr. Santos
                            </Text>
                        </View>
                    </View>
                    <View style={styles.profileSection}>
                        <TouchableOpacity onPress={() => onNavigate("profile")}>
                            <Avatar.Image
                                size={55}
                                source={{ uri: "https://i.pravatar.cc/150?img=11" }}
                                style={{ backgroundColor: theme.colors.surfaceVariant, elevation: 4 }}
                            />
                        </TouchableOpacity>
                        <View style={styles.notificationBadgeContainer}>
                            <TouchableOpacity
                                style={styles.bellIcon}
                                onPress={() => { }}
                            >
                                <Icon name="bell-outline" size={26} color={theme.colors.onSurface} />
                                <View style={[styles.badge, { backgroundColor: "#f43f5e" }]} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </AnimatedView>

            {/* --- Quick Access / Shortcuts Section --- */}
            <AnimatedView delay={200} style={{ marginVertical: 12 }}>
                <Text variant="titleMedium" style={{ fontWeight: "700", color: "#0F172A", marginBottom: 12 }}>
                    Quick Shortcuts
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingBottom: 8 }}>
                    {[
                        { title: "Today's Appointments", subtitle: "12 Scheduled", icon: "calendar-clock", color: "#2563EB", route: "appointments" },
                        { title: "Pending Lab Results", subtitle: "5 Awaiting", icon: "flask-outline", color: "#F59E0B", route: "labs" },
                        { title: "Critical Patients", subtitle: "2 In ICU", icon: "alert-rhombus", color: "#EF4444", route: "patients" },
                        { title: "Outstanding Bills", subtitle: "₱45,000", icon: "cash-multiple", color: "#10B981", route: "billing" },
                    ].map((shortcut, idx) => (
                        <TouchableOpacity key={idx} style={[styles.shortcutCard, { borderLeftColor: shortcut.color }]} onPress={() => onNavigate(shortcut.route)}>
                            <View style={[styles.shortcutIconWrapper, { backgroundColor: shortcut.color }]}>
                                <Icon name={shortcut.icon} size={24} color="#FFF" />
                            </View>
                            <Text style={{ fontWeight: "bold", color: "#0F172A", fontSize: 14 }}>{shortcut.title}</Text>
                            <Text style={{ color: "#64748B", fontSize: 12, marginTop: 4 }}>{shortcut.subtitle}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </AnimatedView>

            {/* --- Status Overview Section --- */}
            <AnimatedView delay={300} style={{ marginBottom: 20 }}>
                <Text variant="titleMedium" style={{ fontWeight: "700", color: "#0F172A", marginBottom: 12 }}>
                    Status Overview
                </Text>
                <View style={styles.statusGrid}>
                    {[
                        { label: "Total Patients", value: "142", icon: "account-group", color: "#6366F1" },
                        { label: "Available Beds", value: "34", icon: "bed-empty", color: "#14B8A6" },
                        { label: "ER Queue", value: "12", icon: "ambulance", color: "#F43F5E" },
                        { label: "On-Duty Staff", value: "48", icon: "doctor", color: "#10B981" },
                    ].map((status, idx) => (
                        <View key={idx} style={styles.statusCard}>
                            <View style={[styles.statusIconWrapper, { backgroundColor: status.color }]}>
                                <Icon name={status.icon} size={24} color="#FFF" />
                            </View>
                            <View style={{ marginLeft: 12 }}>
                                <Text style={{ fontSize: 20, fontWeight: "bold", color: "#0F172A" }}>{status.value}</Text>
                                <Text style={{ fontSize: 12, color: "#64748B" }}>{status.label}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </AnimatedView>

            {/* --- Main Features Grid --- */}
            <Text
                variant="titleLarge"
                style={{
                    fontWeight: "700",
                    color: "#0F172A",
                    marginBottom: 16,
                }}
            >
                Main Services
            </Text>
            <View style={styles.featuresGrid}>
                {PATIENT_FEATURES.map((feature, index) => (
                    <Animated.View
                        key={index}
                        entering={FadeInDown.delay(300 + index * 50).springify()}
                        style={styles.featureItemEgovWrapper}
                    >
                        <TouchableOpacity
                            style={styles.featureItemEgov}
                            activeOpacity={0.7}
                            onPress={() => onNavigate(feature.route)}
                        >
                            <View
                                style={[
                                    styles.featureIconEgov,
                                    { backgroundColor: feature.color },
                                ]}
                            >
                                <Icon name={feature.icon} size={30} color="#FFF" />
                            </View>
                            <Text style={styles.featureLabelEgov} numberOfLines={2}>
                                {feature.label}
                            </Text>
                        </TouchableOpacity>
                    </Animated.View>
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    headerContainer: {
        marginBottom: 8,
        marginTop: 10,
    },
    headerContent: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    dateText: {
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 4,
    },
    greetingText: {
        fontWeight: "400",
        fontSize: 20,
    },
    patientName: {
        fontWeight: "bold",
        fontSize: 26,
        lineHeight: 32,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
    },
    profileSection: {
        alignItems: "center",
        flexDirection: "row",
    },
    notificationBadgeContainer: {
        marginLeft: 12,
    },
    bellIcon: {
        padding: 4,
        position: "relative",
    },
    badge: {
        position: "absolute",
        top: 4,
        right: 4,
        width: 10,
        height: 10,
        borderRadius: 5,
        borderWidth: 1.5,
        borderColor: "#fff",
    },
    shortcutCard: {
        width: 140,
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        marginRight: 12,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        borderLeftWidth: 4,
    },
    shortcutIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
    },
    statusGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    statusCard: {
        width: (width - 44) / 2,
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    statusIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: "center",
        alignItems: "center",
    },
    featuresGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "flex-start",
    },
    featureItemEgovWrapper: {
        width: (width - 32) / 4,
        marginBottom: 20,
        alignItems: "center",
    },
    featureItemEgov: {
        alignItems: "center",
        justifyContent: "flex-start",
        width: "100%",
    },
    featureIconEgov: {
        width: 56,
        height: 56,
        borderRadius: 28, // perfectly circular
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 8,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    featureLabelEgov: {
        fontSize: 12,
        fontWeight: "600",
        color: "#0F172A",
        textAlign: "center",
    },
});
