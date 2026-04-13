import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Card, IconButton, Text, useTheme, Avatar, List, Divider } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { COLORS } from "./_components";

const referrals = [
    { id: 1, to: "St. Luke's Medical Center", from: "FNLGHTC Cardiology", date: "Oct 12, 2024", reason: "Specialized Cardiac Mapping", status: "Approved" },
    { id: 2, to: "National Kidney Institute", from: "FNLGHTC Nephrology", date: "Oct 01, 2024", reason: "Nephro-pathology Review", status: "Pending" },
];

export default function ReferralsScreen() {
    const theme = useTheme();
    const router = useRouter();

    return (
        <View style={styles.container}>
            <LinearGradient colors={["#0D9488", "#0F172A"]} style={styles.header}>
                <View style={styles.headerContent}>
                    <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
                    <Text style={styles.headerTitle}>Outgoing Referrals</Text>
                    <IconButton icon="plus-circle" iconColor="#fff" />
                </View>
            </LinearGradient>

            <View style={styles.main}>
                <Text style={styles.sectionTitle}>STATUS OVERVIEW</Text>
                
                <Card style={styles.summaryCard}>
                    <Card.Content style={styles.summaryContent}>
                         <View style={styles.summaryItem}>
                            <Text style={styles.summaryValue}>02</Text>
                            <Text style={styles.summaryLabel}>Total Sent</Text>
                         </View>
                         <Divider style={styles.vDivider} />
                         <View style={styles.summaryItem}>
                            <Text style={[styles.summaryValue, { color: COLORS.primary }]}>01</Text>
                            <Text style={styles.summaryLabel}>Approved</Text>
                         </View>
                         <Divider style={styles.vDivider} />
                         <View style={styles.summaryItem}>
                            <Text style={[styles.summaryValue, { color: '#f59e0b' }]}>01</Text>
                            <Text style={styles.summaryLabel}>Pending</Text>
                         </View>
                    </Card.Content>
                </Card>

                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>REFERRAL HISTORY</Text>
                {referrals.map(ref => (
                    <Card key={ref.id} style={styles.refCard}>
                        <Card.Content>
                            <View style={styles.refHeader}>
                                <Text style={styles.refDate}>{ref.date}</Text>
                                <View style={[styles.statusBadge, { backgroundColor: ref.status === 'Approved' ? '#dcfce7' : '#fef3c7' }]}>
                                    <Text style={{ color: ref.status === 'Approved' ? '#166534' : '#92400e', fontSize: 10, fontWeight: 'bold' }}>{ref.status}</Text>
                                </View>
                            </View>
                            <Text style={styles.refDest}>{ref.to}</Text>
                            <Text style={styles.refReason}>{ref.reason}</Text>
                            <Divider style={styles.divider} />
                            <Text style={styles.refSource}>From: {ref.from}</Text>
                        </Card.Content>
                    </Card>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: { height: 160, paddingHorizontal: 16, paddingTop: 40, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
    headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
    headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
    
    main: { padding: 20 },
    sectionTitle: { fontSize: 11, fontWeight: 'bold', color: COLORS.primary, letterSpacing: 2, marginBottom: 16 },
    
    summaryCard: { borderRadius: 20, backgroundColor: '#fff', elevation: 2 },
    summaryContent: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
    summaryItem: { flex: 1, alignItems: 'center' },
    summaryValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.secondary },
    summaryLabel: { fontSize: 11, color: COLORS.slate, marginTop: 4 },
    vDivider: { width: 1, height: '80%', backgroundColor: '#f1f5f9' },
    
    refCard: { marginBottom: 12, borderRadius: 20, backgroundColor: '#fff', elevation: 2 },
    refHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    refDate: { fontSize: 11, color: COLORS.slate },
    statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
    refDest: { fontSize: 16, fontWeight: 'bold', color: COLORS.secondary, marginBottom: 4 },
    refReason: { fontSize: 13, color: COLORS.slate, marginBottom: 16 },
    divider: { backgroundColor: '#f1f5f9', marginBottom: 12 },
    refSource: { fontSize: 12, fontWeight: '500', color: COLORS.primary },
});
