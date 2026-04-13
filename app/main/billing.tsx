import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Button, Divider, IconButton, Text, useTheme } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function BillingScreen() {
    const theme = useTheme();
    const router = useRouter();

    const transactions = [
        { id: "TXN-001", date: "Oct 15, 2024", desc: "Laboratory Tests", amount: "₱5,400.00", type: "charge" },
        { id: "TXN-002", date: "Oct 12, 2024", desc: "Consultation Fee", amount: "₱1,200.00", type: "charge" },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: '#000' }}>
            <LinearGradient colors={["#0D9488", "#0F172A"]} style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Icon name="arrow-left" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Billing</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={[styles.balanceCard, { backgroundColor: theme.colors.surface }]}>
                    <Text style={{ color: '#94a3b8' }}>Total Outstanding</Text>
                    <Text style={styles.balanceAmount}>₱45,000.00</Text>
                    <Button mode="contained" style={{ marginTop: 15, borderRadius: 12 }}>PAY NOW</Button>
                </View>

                <Text style={styles.sectionTitle}>Transactions</Text>
                {transactions.map(t => (
                    <View key={t.id} style={[styles.txnItem, { borderBottomColor: '#1e293b', borderBottomWidth: 1 }]}>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontWeight: 'bold', color: '#fff' }}>{t.desc}</Text>
                            <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t.date}</Text>
                        </View>
                        <Text style={{ color: '#fff', fontWeight: 'bold' }}>{t.amount}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    header: { height: 120, justifyContent: 'center', paddingHorizontal: 20, paddingTop: 40 },
    headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 10 },
    content: { padding: 20 },
    balanceCard: { padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 30 },
    balanceAmount: { color: '#fff', fontSize: 32, fontWeight: 'bold', marginTop: 5 },
    sectionTitle: { color: '#94a3b8', fontSize: 12, fontWeight: 'bold', marginBottom: 10, textTransform: 'uppercase' },
    txnItem: { flexDirection: 'row', paddingVertical: 15, alignItems: 'center' },
});
