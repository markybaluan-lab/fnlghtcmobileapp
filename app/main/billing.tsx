import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Button, Divider, IconButton, Text, useTheme } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { AnimatedView } from "./_components";

const { width } = Dimensions.get("window");

export default function BillingScreen() {
    const theme = useTheme();
    const router = useRouter();

    const transactions = [
        { id: "TXN-001", date: "Oct 15, 2024", desc: "Laboratory Tests", amount: "₱5,400.00", type: "charge" },
        { id: "TXN-002", date: "Oct 12, 2024", desc: "Consultation Fee", amount: "₱1,200.00", type: "charge" },
        { id: "TXN-003", date: "Oct 10, 2024", desc: "PhilHealth Deduction", amount: "₱2,500.00", type: "credit" },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
            {/* Header */}
            <LinearGradient
                colors={["#0F172A", "#1E293B"]}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <IconButton icon="arrow-left" iconColor="#FFF" onPress={() => router.back()} />
                    <Text variant="headlineSmall" style={{ color: "#FFF", fontWeight: "bold" }}>Billing & Payments</Text>
                    <IconButton icon="history" iconColor="#FFF" onPress={() => { }} />
                </View>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Balance Summary Card */}
                <AnimatedView delay={100} style={styles.balanceCard}>
                    <View style={styles.balanceHeader}>
                        <Icon name="receipt" size={24} color="#10B981" />
                        <Text style={styles.balanceTitle}>Outstanding Balance</Text>
                    </View>
                    <Text style={styles.amountText}>₱45,000.00</Text>
                    <Text style={styles.dueDateText}>Due on October 30, 2024</Text>

                    <Button
                        mode="contained"
                        style={styles.payButton}
                        buttonColor="#10B981"
                        contentStyle={{ height: 50 }}
                        labelStyle={{ fontSize: 16, fontWeight: "bold" }}
                    >
                        Pay Now
                    </Button>
                </AnimatedView>

                {/* Charges Breakdown */}
                <AnimatedView delay={200}>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Current Charges Breakdown</Text>
                    <View style={styles.breakdownCard}>
                        {[
                            { label: "Room & Board", amount: "₱15,000" },
                            { label: "Laboratory", amount: "₱12,500" },
                            { label: "Pharmacy", amount: "₱8,500" },
                            { label: "Doctor's Professional Fee", amount: "₱9,000" },
                        ].map((item, index, arr) => (
                            <View key={index}>
                                <View style={styles.breakdownRow}>
                                    <Text style={styles.breakdownLabel}>{item.label}</Text>
                                    <Text style={styles.breakdownValue}>{item.amount}</Text>
                                </View>
                                {index < arr.length - 1 && <Divider style={styles.divider} />}
                            </View>
                        ))}
                    </View>
                </AnimatedView>

                {/* Recent Transactions */}
                <AnimatedView delay={300}>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Recent Transactions</Text>
                    {transactions.map((txn, index) => (
                        <View key={index} style={styles.transactionCard}>
                            <View style={[styles.iconContainer, { backgroundColor: txn.type === 'charge' ? '#FEE2E2' : '#D1FAE5' }]}>
                                <Icon
                                    name={txn.type === 'charge' ? "clipboard-text" : "cash-check"}
                                    size={24}
                                    color={txn.type === 'charge' ? '#EF4444' : '#10B981'}
                                />
                            </View>
                            <View style={styles.transactionDetails}>
                                <Text style={styles.transactionDesc}>{txn.desc}</Text>
                                <Text style={styles.transactionDate}>{txn.date} • {txn.id}</Text>
                            </View>
                            <View>
                                <Text style={[styles.transactionAmount, { color: txn.type === 'charge' ? '#0F172A' : '#10B981' }]}>
                                    {txn.type === 'credit' ? '-' : ''}{txn.amount}
                                </Text>
                            </View>
                        </View>
                    ))}
                </AnimatedView>

                {/* Insurance / PhilHealth */}
                <AnimatedView delay={400} style={{ marginTop: 12 }}>
                    <TouchableOpacity style={styles.insuranceCard}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icon name="shield-check" size={28} color="#2563EB" />
                            <View style={{ marginLeft: 12 }}>
                                <Text style={{ fontWeight: 'bold', fontSize: 15, color: '#0F172A' }}>PhilHealth Applied</Text>
                                <Text style={{ fontSize: 13, color: '#64748B' }}>Member ID: 12-3456789-0</Text>
                            </View>
                        </View>
                        <Icon name="chevron-right" size={24} color="#CBD5E1" />
                    </TouchableOpacity>
                </AnimatedView>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingTop: 50,
        paddingBottom: 20,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        elevation: 8,
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    content: {
        padding: 16,
        paddingBottom: 100,
    },
    balanceCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 24,
        alignItems: "center",
        marginBottom: 24,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        borderWidth: 1,
        borderColor: "#F1F5F9",
    },
    balanceHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    balanceTitle: {
        marginLeft: 8,
        fontSize: 14,
        fontWeight: '600',
        color: '#64748B',
    },
    amountText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 4,
    },
    dueDateText: {
        fontSize: 14,
        color: '#EF4444',
        fontWeight: '500',
        marginBottom: 20,
    },
    payButton: {
        width: '100%',
        borderRadius: 16,
        elevation: 0,
    },
    sectionTitle: {
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 12,
    },
    breakdownCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        borderWidth: 1,
        borderColor: "#F1F5F9",
    },
    breakdownRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
    },
    breakdownLabel: {
        fontSize: 15,
        color: '#475569',
    },
    breakdownValue: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#0F172A',
    },
    divider: {
        backgroundColor: '#F1F5F9',
    },
    transactionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        borderWidth: 1,
        borderColor: "#F1F5F9",
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    transactionDetails: {
        flex: 1,
        marginLeft: 12,
    },
    transactionDesc: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 2,
    },
    transactionDate: {
        fontSize: 12,
        color: '#64748B',
    },
    transactionAmount: {
        fontSize: 15,
        fontWeight: 'bold',
    },
    insuranceCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: "#EFF6FF",
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: "#BFDBFE",
    }
});
