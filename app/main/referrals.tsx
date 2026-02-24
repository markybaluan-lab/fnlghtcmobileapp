
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Avatar, Button, Card, IconButton, Text, useTheme } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { AnimatedView } from "./_components";

const referrals = [
    {
        id: 1,
        fromDoctor: "Dr. Jen Rose",
        toSpecialty: "Cardiology",
        toDoctor: "Dr. Mike Ross",
        reason: "Irregular heartbeat detected during routine checkup.",
        date: "Oct 24, 2024",
        status: "Issued", // Issued, Scheduled, Completed
        expiryDate: "Nov 24, 2024"
    },
    {
        id: 2,
        fromDoctor: "Dr. Jen Rose",
        toSpecialty: "Dermatology",
        toDoctor: "Dr. Sarah Lee",
        reason: "Persistent skin rash.",
        date: "Oct 10, 2024",
        status: "Completed",
        expiryDate: "Nov 10, 2024"
    },
];

export default function ReferralsScreen() {
    const theme = useTheme();
    const router = useRouter();

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Issued": return "#f59e0b";
            case "Scheduled": return theme.colors.primary;
            case "Completed": return theme.colors.secondary;
            default: return theme.colors.onSurfaceVariant;
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <LinearGradient
                colors={["#475569", "#1e293b"]}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
                    <Text variant="headlineMedium" style={{ color: "#fff", fontWeight: "bold" }}>Referrals</Text>
                    <IconButton icon="help-circle-outline" iconColor="#fff" />
                </View>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>
                {referrals.map((referral, index) => (
                    <AnimatedView key={referral.id} delay={index * 100}>
                        <Card style={styles.referralCard}>
                            <Card.Content>
                                <View style={[styles.statusStrip, { backgroundColor: getStatusColor(referral.status) }]} />

                                <View style={styles.cardHeader}>
                                    <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>To: {referral.toSpecialty}</Text>
                                    <Text style={[styles.statusText, { color: getStatusColor(referral.status) }]}>{referral.status}</Text>
                                </View>

                                <View style={styles.doctorRow}>
                                    <View style={styles.doctorInfo}>
                                        <Text variant="bodySmall" style={{ color: '#64748b' }}>Referred By</Text>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                                            <Avatar.Text size={24} label={referral.fromDoctor.split(' ').map(n => n[0]).join('').slice(1, 3)} style={{ backgroundColor: '#e2e8f0', marginRight: 8 }} labelStyle={{ fontSize: 10, color: '#475569' }} />
                                            <Text variant="bodyMedium">{referral.fromDoctor}</Text>
                                        </View>
                                    </View>
                                    <Icon name="arrow-right" size={20} color="#94a3b8" />
                                    <View style={styles.doctorInfo}>
                                        <Text variant="bodySmall" style={{ color: '#64748b' }}>Referred To</Text>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                                            <Avatar.Text size={24} label={referral.toDoctor.split(' ').map(n => n[0]).join('').slice(1, 3)} style={{ backgroundColor: theme.colors.primaryContainer, marginRight: 8 }} labelStyle={{ fontSize: 10, color: theme.colors.primary }} />
                                            <Text variant="bodyMedium" style={{ fontWeight: 'bold', color: theme.colors.primary }}>{referral.toDoctor}</Text>
                                        </View>
                                    </View>
                                </View>

                                <View style={styles.reasonBox}>
                                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, fontStyle: 'italic' }}>"{referral.reason}"</Text>
                                </View>

                                <Text variant="bodySmall" style={{ marginTop: 12, color: '#64748b' }}>Expires: {referral.expiryDate}</Text>

                                {referral.status === "Issued" && (
                                    <Button
                                        mode="contained"
                                        icon="calendar-check"
                                        style={{ marginTop: 16 }}
                                        onPress={() => router.push("/main/appointments")}
                                    >
                                        Book Appointment
                                    </Button>
                                )}
                            </Card.Content>
                        </Card>
                    </AnimatedView>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingTop: 50,
        paddingBottom: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    content: {
        padding: 16,
    },
    referralCard: {
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
    },
    statusStrip: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 6,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        paddingLeft: 8,
    },
    statusText: {
        fontWeight: 'bold',
        fontSize: 12,
        textTransform: 'uppercase',
    },
    doctorRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: 8,
        marginBottom: 16,
    },
    doctorInfo: {
        flex: 1,
    },
    reasonBox: {
        backgroundColor: '#f8fafc',
        padding: 12,
        borderRadius: 8,
        marginLeft: 8,
        borderLeftWidth: 2,
        borderLeftColor: '#cbd5e1',
    },
});
