import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Card, IconButton, Text, useTheme, Avatar, List, Divider } from "react-native-paper";
import { BlurView } from "expo-blur";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { COLORS, MainBackground, AnimatedView } from "./_components";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

const referrals = [
    { id: 1, to: "St. Luke's Medical Center", from: "FNLGHTC Cardiology", date: "Oct 12, 2024", reason: "Specialized Cardiac Mapping", status: "Approved" },
    { id: 2, to: "National Kidney Institute", from: "FNLGHTC Nephrology", date: "Oct 01, 2024", reason: "Nephro-pathology Review", status: "Pending" },
];

export default function ReferralsScreen() {
    const theme = useTheme();
    const router = useRouter();

    return (
        <MainBackground>
            <View style={styles.container}>
                <Animated.View entering={FadeInDown.duration(600)} style={styles.headerContainer}>
                    <BlurView intensity={40} tint="light" style={styles.headerGlass}>
                        <View style={styles.headerContent}>
                            <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
                            <Text style={styles.headerTitle}>Outgoing Referrals</Text>
                            <IconButton icon="plus-circle" iconColor="#fff" onPress={() => {}} />
                        </View>
                    </BlurView>
                </Animated.View>

                <ScrollView contentContainerStyle={styles.main} showsVerticalScrollIndicator={false}>
                    <AnimatedView delay={200}>
                        <Text style={styles.sectionTitle}>STATUS OVERVIEW</Text>
                        
                        <View style={styles.summaryCard}>
                            <BlurView intensity={30} tint="light" style={styles.summaryContent}>
                                 <View style={styles.summaryItem}>
                                    <Text style={styles.summaryValue}>02</Text>
                                    <Text style={styles.summaryLabel}>Total Sent</Text>
                                 </View>
                                 <Divider style={styles.vDivider} />
                                 <View style={styles.summaryItem}>
                                    <Text style={[styles.summaryValue, { color: '#34D399' }]}>01</Text>
                                    <Text style={styles.summaryLabel}>Approved</Text>
                                 </View>
                                 <Divider style={styles.vDivider} />
                                 <View style={styles.summaryItem}>
                                    <Text style={[styles.summaryValue, { color: '#FBBF24' }]}>01</Text>
                                    <Text style={styles.summaryLabel}>Pending</Text>
                                 </View>
                            </BlurView>
                        </View>
                    </AnimatedView>

                    <AnimatedView delay={400} style={{ marginTop: 25 }}>
                        <Text style={styles.sectionTitle}>REFERRAL HISTORY</Text>
                        {referrals.map((ref, index) => (
                            <Animated.View key={ref.id} entering={FadeInUp.delay(500 + index * 100).duration(600)}>
                                <View style={styles.refCard}>
                                    <BlurView intensity={30} tint="light" style={styles.refContent}>
                                        <View style={styles.refHeader}>
                                            <Text style={styles.refDate}>{ref.date}</Text>
                                            <View style={[styles.statusBadge, { backgroundColor: ref.status === 'Approved' ? 'rgba(52, 211, 153, 0.2)' : 'rgba(251, 191, 36, 0.2)' }]}>
                                                <Text style={{ color: ref.status === 'Approved' ? '#34D399' : '#FBBF24', fontSize: 10, fontWeight: '900' }}>
                                                    {ref.status.toUpperCase()}
                                                </Text>
                                            </View>
                                        </View>
                                        <Text style={styles.refDest}>{ref.to}</Text>
                                        <Text style={styles.refReason}>{ref.reason}</Text>
                                        <Divider style={styles.divider} />
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <Icon name="hospital-building" color="rgba(255,255,255,0.6)" size={16} />
                                            <Text style={styles.refSource}>From: {ref.from}</Text>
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
    headerContainer: {
        marginBottom: 10,
    },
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
    },
    headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
    headerTitle: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 1 },
    
    main: { padding: 20, paddingBottom: 100 },
    sectionTitle: { fontSize: 12, fontWeight: '900', color: '#FFF', letterSpacing: 2, marginBottom: 15 },
    
    summaryCard: { borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: GLASS_BORDER },
    summaryContent: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 20 },
    summaryItem: { flex: 1, alignItems: 'center' },
    summaryValue: { fontSize: 24, fontWeight: '900', color: '#FFF' },
    summaryLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 4, fontWeight: '700' },
    vDivider: { width: 1, height: '80%', backgroundColor: 'rgba(255,255,255,0.1)' },
    
    refCard: { marginBottom: 15, borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: GLASS_BORDER },
    refContent: { padding: 20 },
    refHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    refDate: { fontSize: 12, color: 'rgba(255,255,255,0.6)', fontWeight: '700' },
    statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
    refDest: { fontSize: 18, fontWeight: '900', color: '#FFF', marginBottom: 4 },
    refReason: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 15, fontWeight: '600' },
    divider: { backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: 15 },
    refSource: { fontSize: 12, fontWeight: '700', color: '#2DD4BF', marginLeft: 8 },
});
