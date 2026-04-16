import React, { useMemo } from "react";
import { ScrollView, StyleSheet, View, TouchableOpacity, Dimensions } from "react-native";
import { Text, Card, Avatar, IconButton, useTheme, Divider } from "react-native-paper";
import { useRouter } from "expo-router";
import { BlurView } from "expo-blur";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { AnimatedView, COLORS, MainBackground } from "./_components";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");
const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

// Mock Data
const activeAdmission = {
    patientId: "HOSP-2026-0421",
    room: "302A",
    bed: "Bed 04",
    admittedDate: "Oct 14, 2025",
    admittedTime: "09:45 AM",
    attendingDoctor: "Dr. Maria Santos",
    diagnosis: "Acute Nasopharyngitis with mild fever",
    status: "Active",
};

const admissionHistory = [
    { id: 1, date: "May 12, 2025", reason: "Annual Checkup / Observation", days: 2, status: "Discharged" },
    { id: 2, date: "Jan 03, 2025", reason: "Viral Infection", days: 4, status: "Discharged" },
];

const latestVitals = [
    { label: "Temp", value: "37.5°C", icon: "thermometer", color: "#F87171" },
    { label: "BP", value: "110/70", icon: "gauge", color: "#34D399" },
    { label: "Heart", value: "78 bpm", icon: "heart-pulse", color: "#F472B6" },
];

export default function AdmissionsScreen() {
    const theme = useTheme();
    const router = useRouter();

    return (
        <MainBackground>
            <View style={styles.container}>
                <Animated.View entering={FadeInDown.duration(600)}>
                    <BlurView intensity={40} tint="light" style={styles.headerGlass}>
                        <View style={styles.headerTop}>
                            <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
                            <Text style={styles.headerTitle}>Admissions</Text>
                            <IconButton icon="dots-vertical" iconColor="#fff" />
                        </View>
                        
                        {/* Status Summary */}
                        <View style={styles.statusBanner}>
                           <View style={styles.statusBlur}>
                                <View style={styles.bannerRow}>
                                    <View style={[styles.statusIndicator, { backgroundColor: '#34D399' }]} />
                                    <Text style={styles.statusText}>CURRENTLY ADMITTED</Text>
                                </View>
                                <Text style={styles.roomText}>Room {activeAdmission.room} • {activeAdmission.bed}</Text>
                           </View>
                        </View>
                    </BlurView>
                </Animated.View>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Active Admission Details */}
                    <AnimatedView delay={200}>
                        <View style={styles.mainCard}>
                            <BlurView intensity={30} tint="light" style={styles.mainCardBlur}>
                                <View style={styles.cardHeader}>
                                    <View>
                                        <Text style={styles.mainLabel}>ADMISSION DATE</Text>
                                        <Text style={styles.mainValue}>{activeAdmission.admittedDate}</Text>
                                    </View>
                                    <Avatar.Icon size={48} icon="hospital-building" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }} color="#FFF" />
                                </View>
                                
                                <Divider style={styles.divider} />
                                
                                <View style={styles.detailRow}>
                                    <View style={styles.detailIconWrapper}>
                                        <Icon name="doctor" size={20} color="#2DD4BF" />
                                    </View>
                                    <View style={{ marginLeft: 15 }}>
                                        <Text style={styles.detailLabel}>Attending Physician</Text>
                                        <Text style={styles.detailValue}>{activeAdmission.attendingDoctor}</Text>
                                    </View>
                                </View>

                                <View style={[styles.detailRow, { marginTop: 20 }]}>
                                    <View style={styles.detailIconWrapper}>
                                        <Icon name="clipboard-text-outline" size={20} color="#A78BFA" />
                                    </View>
                                    <View style={{ marginLeft: 15 }}>
                                        <Text style={styles.detailLabel}>Primary Diagnosis</Text>
                                        <Text style={styles.detailValue}>{activeAdmission.diagnosis}</Text>
                                    </View>
                                </View>
                            </BlurView>
                        </View>
                    </AnimatedView>

                    {/* Latest Vitals Grid */}
                    <AnimatedView delay={300} style={{ marginTop: 20 }}>
                        <Text style={styles.sectionTitle}>LATEST VITALS (12:00 PM)</Text>
                        <View style={styles.vitalsRow}>
                            {latestVitals.map((v, i) => (
                                <Animated.View key={i} entering={FadeInUp.delay(300 + (i * 100)).duration(600)} style={styles.vitalItem}>
                                    <View style={styles.vitalCard}>
                                        <BlurView intensity={30} tint="light" style={styles.vitalContent}>
                                            <Icon name={v.icon as any} size={28} color={v.color} />
                                            <Text style={styles.vitalValue}>{v.value}</Text>
                                            <Text style={styles.vitalLabel}>{v.label}</Text>
                                        </BlurView>
                                    </View>
                                </Animated.View>
                            ))}
                        </View>
                    </AnimatedView>

                    {/* Admission History */}
                    <AnimatedView delay={600} style={{ marginTop: 25 }}>
                        <Text style={styles.sectionTitle}>ADMISSION HISTORY</Text>
                        {admissionHistory.map((history, i) => (
                            <Animated.View key={history.id} entering={FadeInUp.delay(700 + (i * 100)).duration(600)}>
                                <View style={styles.historyCard}>
                                    <BlurView intensity={30} tint="light" style={styles.historyContent}>
                                        <View style={styles.historyIcon}>
                                            <Icon name="history" size={24} color="#FFF" />
                                        </View>
                                        <View style={{ flex: 1, marginLeft: 16 }}>
                                            <View style={styles.historyHeader}>
                                                <Text style={styles.historyDate}>{history.date}</Text>
                                                <View style={styles.historyStatusBadge}>
                                                    <Text style={styles.historyStatus}>{history.status.toUpperCase()}</Text>
                                                </View>
                                            </View>
                                            <Text style={styles.historyReason}>{history.reason}</Text>
                                            <Text style={styles.historyDuration}>{history.days} days hospital stay</Text>
                                        </View>
                                    </BlurView>
                                </View>
                            </Animated.View>
                        ))}
                    </AnimatedView>
                </ScrollView>
            </View>
        </MainBackground>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'transparent' },
    headerGlass: {
        paddingTop: 50,
        paddingBottom: 25,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
        borderBottomWidth: 1,
        borderBottomColor: GLASS_BORDER,
        borderLeftWidth: 1,
        borderLeftColor: GLASS_BORDER,
        borderRightWidth: 1,
        borderRightColor: GLASS_BORDER,
        overflow: 'hidden',
        marginBottom: 10,
    },
    headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
    headerTitle: { color: '#fff', fontWeight: '900', fontSize: 24, letterSpacing: 1 },
    statusBanner: { paddingHorizontal: 20, marginTop: 20 },
    statusBlur: { padding: 20, borderRadius: 24, backgroundColor: 'rgba(0,0,0,0.15)', borderWidth: 1, borderColor: GLASS_BORDER },
    bannerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
    statusIndicator: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
    statusText: { color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: '900', letterSpacing: 1 },
    roomText: { color: '#fff', fontSize: 28, fontWeight: '900', marginTop: 5 },

    scrollContent: { padding: 20, paddingBottom: 100 },
    mainCard: { borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: GLASS_BORDER },
    mainCardBlur: { padding: 25 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    mainLabel: { fontSize: 11, fontWeight: '900', color: 'rgba(255,255,255,0.6)', letterSpacing: 1 },
    mainValue: { fontSize: 20, fontWeight: '900', color: '#FFF', marginTop: 5 },
    divider: { marginVertical: 20, backgroundColor: 'rgba(255,255,255,0.1)' },
    detailRow: { flexDirection: 'row', alignItems: 'center' },
    detailIconWrapper: { width: 44, height: 44, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    detailLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: '700' },
    detailValue: { fontSize: 15, fontWeight: '900', color: '#FFF', marginTop: 3 },

    sectionTitle: { fontSize: 12, fontWeight: '900', color: '#FFF', letterSpacing: 1.5, marginBottom: 15 },
    vitalsRow: { flexDirection: 'row', justifyContent: 'space-between' },
    vitalItem: { width: (width - 60) / 3 },
    vitalCard: { borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: GLASS_BORDER },
    vitalContent: { alignItems: 'center', paddingVertical: 20, paddingHorizontal: 10 },
    vitalValue: { fontSize: 18, fontWeight: '900', color: '#FFF', marginTop: 10 },
    vitalLabel: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 4, fontWeight: '700' },

    historyCard: { marginBottom: 15, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: GLASS_BORDER },
    historyContent: { flexDirection: 'row', alignItems: 'center', padding: 20 },
    historyIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
    historyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    historyDate: { fontSize: 14, fontWeight: '900', color: '#FFF' },
    historyStatusBadge: { backgroundColor: 'rgba(52, 211, 153, 0.2)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
    historyStatus: { fontSize: 10, fontWeight: '900', color: '#34D399' },
    historyReason: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 5, fontWeight: '600' },
    historyDuration: { fontSize: 11, color: '#2DD4BF', marginTop: 8, fontWeight: '900' },
});
