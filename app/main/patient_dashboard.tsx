import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import React, { useContext } from "react";
import { Dimensions, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Avatar, Text, useTheme } from "react-native-paper";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { GlobalStore } from "../store";
import { ChartWidget } from "./_components";
import { AppSettingsContext, initialData } from "./_context";

const { width } = Dimensions.get("window");

const GLASS_COLOR = 'rgba(255, 255, 255, 0.15)';
const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

export const PatientDashboard = React.memo(({
    onNavigate,
}: {
    onNavigate: (screen: string) => void;
}) => {
    const { metrics, roleData } = initialData;
    const { userRole, userName } = useContext(AppSettingsContext);
    const theme = useTheme();

    const profile = GlobalStore.patientProfile || {
        fname: userName || "Patient",
    };

    const patientFeatures = React.useMemo(() => [
        { label: "Patient Records", icon: "folder-account", color: "#60A5FA", route: "records" },
        { label: "Appointments", icon: "calendar-clock", color: "#34D399", route: "appointments" },
        { label: "Laboratory Results", icon: "flask", color: "#A78BFA", route: "labs" },
        { label: "Billing & Payments", icon: "receipt", color: "#FBBF24", route: "billing" },
        { label: "Admissions", icon: "hospital-building", color: "#F472B6", route: "admissions" },
        { label: "Pharmacy", icon: "pill", color: "#2DD4BF", route: "pharmacy" },
        { label: "Reports", icon: "file-chart", color: "#818CF8", route: "reports" },
        { label: "Staff Directory", icon: "doctor", color: "#60A5FA", route: "doctors" },
    ], []);

    const getTimeGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return "Good Morning";
        if (hour < 18) return "Good Afternoon";
        return "Good Evening";
    };

    return (
        <ScrollView
            contentContainerStyle={[styles.container, { paddingBottom: 100 }]}
            showsVerticalScrollIndicator={false}
        >
            {/* --- Premium Header Section --- */}
            <Animated.View entering={FadeInDown.duration(800)} style={styles.headerOuter}>
                <View style={styles.headerContent}>
                    <View>
                        <Text variant="titleMedium" style={styles.greetingText}>
                            {getTimeGreeting()},
                        </Text>
                        <Text variant="headlineMedium" style={styles.patientName}>
                            {profile.fname}
                        </Text>
                        <View style={styles.roleBadge}>
                            <Icon name="shield-check" size={14} color="#2DD4BF" />
                            <Text style={styles.roleText}>{userRole.toUpperCase()} ACCOUNT</Text>
                        </View>
                    </View>
                    <View style={styles.headerActions}>
                        <TouchableOpacity 
                            onPress={() => onNavigate("profile")}
                            style={styles.avatarWrapper}
                        >
                            <Avatar.Icon
                                size={50}
                                icon="account"
                                style={styles.avatar}
                                color="#FFF"
                            />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.notificationBtn}>
                            <BlurView intensity={30} tint="light" style={styles.notifBlur}>
                                <Icon name="bell-outline" size={24} color="#FFF" />
                                <View style={styles.badge} />
                            </BlurView>
                        </TouchableOpacity>
                    </View>
                </View>
            </Animated.View>

            {/* --- Intelligence Metrics --- */}
            <Animated.View entering={FadeInUp.delay(200).duration(800)} style={styles.sectionContainer}>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                    HOSPITAL STATUS
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.metricsScrollView}>
                    {[
                        { icon: "bed-empty", value: metrics.admitted, label: "Admitted", color: "#34D399" },
                        { icon: "alert-circle", value: metrics.critical, label: "Critical", color: "#F87171" },
                        { icon: "doctor", value: metrics.doctorsOnShift, label: "Staff Active", color: "#818CF8" },
                        { icon: "clock-outline", value: "12", label: "ER Wait", color: "#FBBF24" }
                    ].map((metric, index) => (
                        <View key={index} style={styles.metricCardWrapper}>
                            <BlurView intensity={40} tint="light" style={styles.glassCard}>
                                <View style={[styles.metricIconCircle, { backgroundColor: metric.color + '20' }]}>
                                    <Icon name={metric.icon as any} size={22} color={metric.color} />
                                </View>
                                <Text style={styles.metricValue}>{metric.value}</Text>
                                <Text style={styles.metricLabel}>{metric.label}</Text>
                            </BlurView>
                        </View>
                    ))}
                </ScrollView>
            </Animated.View>

            {/* --- Analytics Section --- */}
            <Animated.View entering={FadeInUp.delay(400).duration(800)} style={styles.analyticsSection}>
                <BlurView intensity={20} tint="light" style={styles.chartGlass}>
                    <Text variant="titleMedium" style={[styles.sectionTitle, { marginBottom: 15 }]}>
                        Analytics Preview
                    </Text>
                    <ChartWidget title="" data={roleData.admin.chartData} type="pie" />
                </BlurView>
            </Animated.View>

            {/* --- Quick Access Shortcuts --- */}
            <Animated.View entering={FadeInUp.delay(600).duration(800)} style={styles.sectionContainer}>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                    QUICK ACTIONS
                </Text>
                <View style={styles.statusGrid}>
                    {[
                        { title: "Today's Schedule", subtitle: "12 Pending", icon: "calendar-clock", color: "#2DD4BF", route: "appointments" },
                        { title: "Lab Status", subtitle: "Results Ready", icon: "flask", color: "#A78BFA", route: "labs" },
                    ].map((shortcut, idx) => (
                        <TouchableOpacity key={idx} style={styles.statusCard} onPress={() => onNavigate(shortcut.route)}>
                            <BlurView intensity={40} tint="light" style={styles.glassStatusCard}>
                                <View style={[styles.statusIconWrapper, { backgroundColor: shortcut.color }]}>
                                    <Icon name={shortcut.icon as any} size={22} color="#FFF" />
                                </View>
                                <View style={styles.statusTextContainer}>
                                    <Text style={styles.statusTitle}>{shortcut.title}</Text>
                                    <Text style={styles.statusSubtitle}>{shortcut.subtitle}</Text>
                                </View>
                            </BlurView>
                        </TouchableOpacity>
                    ))}
                </View>
            </Animated.View>

            {/* --- Main Services Grid --- */}
            <Animated.View entering={FadeInUp.delay(800)} style={styles.sectionContainer}>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                    HOSPITAL MODULES
                </Text>
                <View style={styles.featuresGrid}>
                    {patientFeatures.map((feature, index) => (
                        <Animated.View
                            key={index}
                            entering={FadeInUp.delay(900 + index * 50).duration(800)}
                            style={styles.featureItemWrapper}
                        >
                            <TouchableOpacity
                                activeOpacity={0.7}
                                onPress={() => onNavigate(feature.route)}
                                style={styles.featureCard}
                            >
                                <BlurView intensity={30} tint="light" style={styles.featureBlur}>
                                    <View style={[styles.featureIconContainer, { borderColor: feature.color + '40' }]}>
                                        <Icon name={feature.icon as any} size={26} color={feature.color} />
                                    </View>
                                    <Text style={styles.featureLabel} numberOfLines={1}>
                                        {feature.label.split(' ')[0]}
                                    </Text>
                                </BlurView>
                            </TouchableOpacity>
                        </Animated.View>
                    ))}
                </View>
            </Animated.View>
        </ScrollView>
    );
});

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    headerOuter: {
        marginTop: 40,
        marginBottom: 25,
    },
    headerContent: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    greetingText: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontWeight: "500",
        letterSpacing: 1,
    },
    patientName: {
        color: "#FFF",
        fontWeight: "800",
        fontSize: 32,
        lineHeight: 38,
        marginTop: 4,
    },
    roleBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(45, 212, 191, 0.15)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        marginTop: 8,
        alignSelf: 'flex-start',
    },
    roleText: {
        color: '#2DD4BF',
        fontSize: 10,
        fontWeight: '900',
        marginLeft: 5,
        letterSpacing: 1,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarWrapper: {
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
        borderRadius: 25,
        padding: 2,
    },
    avatar: {
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    notificationBtn: {
        marginLeft: 15,
        borderRadius: 15,
        overflow: 'hidden',
    },
    notifBlur: {
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badge: {
        position: "absolute",
        top: 10,
        right: 10,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: "#F87171",
        borderWidth: 2,
        borderColor: '#020617',
    },
    sectionContainer: {
        marginBottom: 25,
    },
    sectionTitle: {
        color: 'rgba(255,255,255,1)',
        fontWeight: "900",
        fontSize: 14,
        letterSpacing: 1.5,
        marginBottom: 15,
        textTransform: 'uppercase',
    },
    metricsScrollView: {
        marginHorizontal: -20,
        paddingHorizontal: 20,
    },
    metricCardWrapper: {
        width: 130,
        marginRight: 15,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: GLASS_BORDER,
    },
    glassCard: {
        padding: 20,
    },
    metricIconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    metricValue: {
        fontSize: 24,
        fontWeight: "900",
        color: "#FFF",
    },
    metricLabel: {
        fontSize: 12,
        color: "rgba(255,255,255,0.6)",
        marginTop: 2,
        fontWeight: '600',
    },
    analyticsSection: {
        marginBottom: 25,
        borderRadius: 30,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: GLASS_BORDER,
    },
    chartGlass: {
        padding: 20,
    },
    statusGrid: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    statusCard: {
        width: (width - 55) / 2,
        borderRadius: 24,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: GLASS_BORDER,
    },
    glassStatusCard: {
        flexDirection: "row",
        alignItems: "center",
        padding: 15,
    },
    statusIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
    },
    statusTextContainer: {
        marginLeft: 12,
        flex: 1,
    },
    statusTitle: {
        fontSize: 13,
        fontWeight: "900",
        color: "#FFF",
    },
    statusSubtitle: {
        fontSize: 10,
        color: "rgba(255,255,255,0.6)",
        marginTop: 2,
    },
    featuresGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    featureItemWrapper: {
        width: (width - 60) / 4,
        marginBottom: 15,
    },
    featureCard: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: GLASS_BORDER,
    },
    featureBlur: {
        alignItems: "center",
        paddingVertical: 15,
    },
    featureIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 8,
        borderWidth: 1,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    featureLabel: {
        fontSize: 10,
        fontWeight: "800",
        color: "#FFF",
        textAlign: "center",
    },
});
