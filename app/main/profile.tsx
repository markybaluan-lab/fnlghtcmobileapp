import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Avatar, Button, Divider, Text, useTheme } from "react-native-paper";
import Animated, { FadeInDown } from "react-native-reanimated";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { AnimatedView } from "./_components";

const { width } = Dimensions.get("window");

export const ProfileScreen = () => {
    const theme = useTheme();

    const renderCardAction = (icon: string, label: string, color: string, onPress = () => { }) => (
        <TouchableOpacity style={styles.actionRow} onPress={onPress}>
            <View style={[styles.actionIconContainer, { backgroundColor: color }]}>
                <Icon name={icon} size={22} color="#FFF" />
            </View>
            <Text style={styles.actionLabel}>{label}</Text>
            <Icon name="chevron-right" size={24} color="#CBD5E1" />
        </TouchableOpacity>
    );

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: "#F8FAFC" }} // Light gray background
            contentContainerStyle={{ paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
        >
            {/* --- Animated Header --- */}
            <Animated.View entering={FadeInDown.duration(600)} style={styles.headerContainer}>
                <LinearGradient
                    colors={["#0F172A", "#1E293B"]}
                    style={styles.headerBackground}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                >
                    <View style={styles.headerContent}>
                        <Avatar.Image
                            size={100}
                            source={{ uri: "https://i.pravatar.cc/150?img=11" }}
                            style={{ backgroundColor: theme.colors.surfaceVariant, elevation: 4 }}
                        />
                        <Text variant="headlineMedium" style={{ color: "#FFF", fontWeight: 'bold', marginTop: 12 }}>
                            Mark Johnson
                        </Text>
                        <Text variant="bodyLarge" style={{ color: "#94A3B8" }}>
                            ID: PT-2024-8901
                        </Text>
                        <View style={[styles.badge, { backgroundColor: "#10B98120" }]}>
                            <Text style={{ color: "#10B981", fontSize: 12, fontWeight: 'bold' }}>VERIFIED PATIENT</Text>
                        </View>
                    </View>
                </LinearGradient>
            </Animated.View>

            {/* --- Info Card --- */}
            <AnimatedView delay={200} style={styles.sectionContainer}>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                    Personal Information
                </Text>
                <View style={styles.card}>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Date of Birth</Text>
                        <Text style={styles.infoValue}>Oct 12, 1985 (39 yrs)</Text>
                    </View>
                    <Divider style={styles.divider} />
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Blood Type</Text>
                        <Text style={styles.infoValue}>O Positive (O+)</Text>
                    </View>
                    <Divider style={styles.divider} />
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Phone</Text>
                        <Text style={styles.infoValue}>+63 917 123 4567</Text>
                    </View>
                    <Divider style={styles.divider} />
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Email</Text>
                        <Text style={styles.infoValue}>mark.j@email.com</Text>
                    </View>
                    <Divider style={styles.divider} />
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Address</Text>
                        <Text style={styles.infoValue}>Quezon City, Metro Manila</Text>
                    </View>
                </View>
            </AnimatedView>

            {/* --- Medical Contacts --- */}
            <AnimatedView delay={300} style={styles.sectionContainer}>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                    Emergency Contact
                </Text>
                <View style={styles.card}>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Name</Text>
                        <Text style={styles.infoValue}>Sarah Johnson</Text>
                    </View>
                    <Divider style={styles.divider} />
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Relation</Text>
                        <Text style={styles.infoValue}>Spouse</Text>
                    </View>
                    <Divider style={styles.divider} />
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Phone</Text>
                        <Text style={styles.infoValue}>+63 918 765 4321</Text>
                    </View>
                </View>
            </AnimatedView>

            {/* --- Account Settings --- */}
            <AnimatedView delay={400} style={styles.sectionContainer}>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                    Settings
                </Text>
                <View style={styles.card}>
                    {renderCardAction("shield-account", "Account Security", "#2563EB")}
                    <Divider style={styles.divider} />
                    {renderCardAction("bell-ring", "Notifications", "#F59E0B")}
                    <Divider style={styles.divider} />
                    {renderCardAction("translate", "Language Options", "#10B981")}
                    <Divider style={styles.divider} />
                    {renderCardAction("help-circle", "Help & Support", "#64748B")}
                </View>
            </AnimatedView>

            {/* --- Logout Button --- */}
            <AnimatedView delay={500} style={{ marginHorizontal: 16, marginTop: 24 }}>
                <Button
                    mode="contained"
                    buttonColor="#F43F5E"
                    icon="logout"
                    style={styles.logoutButton}
                    contentStyle={{ paddingVertical: 6 }}
                >
                    Log Out
                </Button>
            </AnimatedView>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        marginBottom: 16,
    },
    headerBackground: {
        paddingTop: 60,
        paddingBottom: 32,
        alignItems: 'center',
    },
    headerContent: {
        alignItems: 'center',
    },
    badge: {
        marginTop: 12,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    sectionContainer: {
        marginHorizontal: 16,
        marginTop: 16,
    },
    sectionTitle: {
        fontWeight: 'bold',
        color: "#0F172A",
        marginBottom: 12,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 8,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    infoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 12,
    },
    infoLabel: {
        color: "#64748B",
        fontSize: 14,
        flex: 1,
    },
    infoValue: {
        color: "#0F172A",
        fontSize: 14,
        fontWeight: "600",
        flex: 2,
        textAlign: "right",
    },
    divider: {
        backgroundColor: "#F1F5F9",
    },
    actionRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
    },
    actionIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    actionLabel: {
        flex: 1,
        color: "#0F172A",
        fontSize: 15,
        fontWeight: "500",
    },
    logoutButton: {
        borderRadius: 12,
    }
});
