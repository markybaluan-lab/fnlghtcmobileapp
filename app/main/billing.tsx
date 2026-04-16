import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Button, Divider, IconButton, Text, useTheme } from "react-native-paper";
import { BlurView } from "expo-blur";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { COLORS, MainBackground, AnimatedView } from "./_components";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");
const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

export default function BillingScreen() {
    const theme = useTheme();
    const router = useRouter();

    const transactions = [
        { id: "TXN-001", date: "Oct 15, 2024", desc: "Laboratory Tests", amount: "₱5,400.00", type: "charge" },
        { id: "TXN-002", date: "Oct 12, 2024", desc: "Consultation Fee", amount: "₱1,200.00", type: "charge" },
    ];

    return (
        <MainBackground>
            <View style={{ flex: 1, backgroundColor: 'transparent' }}>
                <Animated.View entering={FadeInDown.duration(600)}>
                    <BlurView intensity={40} tint="light" style={styles.headerGlass}>
                        <View style={styles.headerTop}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                                <Icon name="arrow-left" size={24} color="#fff" />
                            </TouchableOpacity>
                            <Text style={styles.headerTitle}>Billing & Payments</Text>
                            <View style={{ width: 40 }} />
                        </View>
                    </BlurView>
                </Animated.View>

                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <AnimatedView delay={200}>
                        <View style={styles.balanceCard}>
                            <BlurView intensity={30} tint="light" style={styles.balanceBlur}>
                                <View style={styles.iconWrapper}>
                                    <Icon name="cash-multiple" size={32} color="#FBBF24" />
                                </View>
                                <Text style={styles.balanceLabel}>TOTAL OUTSTANDING BALANCE</Text>
                                <Text style={styles.balanceAmount}>₱45,000.00</Text>
                                <Button 
                                    mode="contained" 
                                    style={styles.payButton}
                                    buttonColor="#2DD4BF"
                                    contentStyle={{ height: 50 }}
                                    labelStyle={{ fontWeight: '900', letterSpacing: 1 }}
                                    onPress={() => {}}
                                >
                                    PAY NOW
                                </Button>
                            </BlurView>
                        </View>
                    </AnimatedView>

                    <AnimatedView delay={400} style={{ marginTop: 20 }}>
                        <Text style={styles.sectionTitle}>RECENT TRANSACTIONS</Text>
                        <View style={styles.txnList}>
                            {transactions.map((t, index) => (
                                <Animated.View key={t.id} entering={FadeInUp.delay(500 + (index * 100)).duration(600)}>
                                    <View style={styles.txnItem}>
                                        <BlurView intensity={20} tint="light" style={styles.txnBlur}>
                                            <View style={styles.txnIcon}>
                                                <Icon name="receipt" size={20} color="#60A5FA" />
                                            </View>
                                            <View style={{ flex: 1, marginLeft: 15 }}>
                                                <Text style={styles.txnDesc}>{t.desc}</Text>
                                                <Text style={styles.txnDate}>{t.date}</Text>
                                            </View>
                                            <Text style={styles.txnAmount}>{t.amount}</Text>
                                        </BlurView>
                                    </View>
                                </Animated.View>
                            ))}
                        </View>
                    </AnimatedView>
                </ScrollView>
            </View>
        </MainBackground>
    );
}

const styles = StyleSheet.create({
    headerGlass: {
        paddingTop: 50,
        paddingBottom: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderBottomWidth: 1,
        borderBottomColor: GLASS_BORDER,
        borderLeftWidth: 1,
        borderLeftColor: GLASS_BORDER,
        borderRightWidth: 1,
        borderRightColor: GLASS_BORDER,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
        overflow: 'hidden',
    },
    headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
    backButton: { width: 40, height: 40, justifyContent: 'center' },
    headerTitle: { color: '#fff', fontSize: 22, fontWeight: '900', letterSpacing: 1 },
    content: { padding: 20 },
    balanceCard: { borderRadius: 30, overflow: 'hidden', borderWidth: 1, borderColor: GLASS_BORDER },
    balanceBlur: { padding: 30, alignItems: 'center' },
    iconWrapper: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(251, 191, 36, 0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
    balanceLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11, fontWeight: '900', letterSpacing: 1.5, marginBottom: 5 },
    balanceAmount: { color: '#FFF', fontSize: 36, fontWeight: '900' },
    payButton: { marginTop: 25, borderRadius: 20, width: '100%', elevation: 4 },
    sectionTitle: { color: '#FFF', fontSize: 12, fontWeight: '900', marginBottom: 15, letterSpacing: 1.5 },
    txnList: { },
    txnItem: { marginBottom: 12, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    txnBlur: { flexDirection: 'row', padding: 15, alignItems: 'center' },
    txnIcon: { width: 44, height: 44, borderRadius: 15, backgroundColor: 'rgba(96, 165, 250, 0.15)', justifyContent: 'center', alignItems: 'center' },
    txnDesc: { fontWeight: '900', color: '#FFF', fontSize: 15 },
    txnDate: { color: 'rgba(255,255,255,0.6)', fontSize: 12, marginTop: 4, fontWeight: '600' },
    txnAmount: { color: '#FFF', fontWeight: '900', fontSize: 16 },
});
