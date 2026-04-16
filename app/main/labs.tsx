import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, View, TouchableOpacity, Dimensions } from "react-native";
import { Button, Card, Divider, IconButton, Modal, Portal, Text, useTheme } from "react-native-paper";
import { BlurView } from "expo-blur";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { COLORS, MainBackground, AnimatedView } from "./_components";

const { width } = Dimensions.get('window');
const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

const labResults = [
    {
        id: 1,
        testName: "Complete Blood Count (CBC)",
        date: "Oct 20, 2025",
        status: "Completed",
        hospital: "Far North Luzon General Hospital",
    },
];

export default function LabsScreen() {
    const theme = useTheme();
    const router = useRouter();
    const [visible, setVisible] = React.useState(false);
    const [selectedResult, setSelectedResult] = React.useState<any>(null);

    const showModal = (result: any) => {
        setSelectedResult(result);
        setVisible(true);
    };

    const hideModal = () => setVisible(false);

    return (
        <MainBackground>
            <View style={{ flex: 1, backgroundColor: 'transparent' }}>
                <BlurView intensity={40} tint="light" style={styles.headerGlass}>
                    <View style={styles.headerTopRow}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                            <Icon name="arrow-left" size={24} color="#fff" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Lab Results</Text>
                        <View style={{ width: 40 }} /> 
                    </View>
                </BlurView>

                <ScrollView contentContainerStyle={styles.content}>
                    {labResults.map((r, index) => (
                        <AnimatedView key={r.id} delay={index * 100}>
                            <View style={styles.cardWrapper}>
                                <BlurView intensity={30} tint="light" style={styles.cardBlur}>
                                    <View style={styles.cardHeader}>
                                        <View style={styles.iconContainer}>
                                            <Icon name="flask-outline" size={24} color="#A78BFA" />
                                        </View>
                                        <View style={{ flex: 1, marginLeft: 15 }}>
                                            <Text style={styles.testName}>{r.testName}</Text>
                                            <Text style={styles.hospitalName}>{r.hospital}</Text>
                                        </View>
                                        <View style={styles.statusBadge}>
                                            <Text style={styles.statusText}>{r.status.toUpperCase()}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.cardFooter}>
                                        <View style={styles.footerItem}>
                                            <Icon name="calendar-range" size={14} color="rgba(255,255,255,0.6)" />
                                            <Text style={styles.footerText}>{r.date}</Text>
                                        </View>
                                        <Button 
                                            mode="contained" 
                                            icon="eye" 
                                            style={styles.viewButton}
                                            buttonColor="#2DD4BF"
                                            labelStyle={{ fontWeight: '900', fontSize: 12 }}
                                            onPress={() => showModal(r)}
                                        >
                                            VIEW RESULT
                                        </Button>
                                    </View>
                                </BlurView>
                            </View>
                        </AnimatedView>
                    ))}
                </ScrollView>

                <Portal>
                    <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={styles.modal}>
                        <BlurView intensity={100} tint="dark" style={styles.modalBlur}>
                            {selectedResult && (
                                <View>
                                    <View style={styles.modalHeader}>
                                        <Text style={styles.modalTitle}>{selectedResult.testName}</Text>
                                        <IconButton icon="close" iconColor="#FFF" size={20} onPress={hideModal} />
                                    </View>
                                    
                                    <Divider style={styles.divider} />
                                    
                                    <View style={styles.resultDetails}>
                                        <View style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>Reference Range:</Text>
                                            <Text style={[styles.detailValue, { color: '#34D399' }]}>NORMAL</Text>
                                        </View>
                                        <View style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>Hospital:</Text>
                                            <Text style={styles.detailValue}>{selectedResult.hospital}</Text>
                                        </View>
                                        <View style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>Date Tested:</Text>
                                            <Text style={styles.detailValue}>{selectedResult.date}</Text>
                                        </View>
                                    </View>

                                    <View style={styles.viewOnlyBadge}>
                                        <Icon name="shield-check" size={16} color="#2DD4BF" />
                                        <Text style={styles.viewOnlyText}>Official View-Only Medical Record</Text>
                                    </View>

                                    <Button 
                                        mode="contained" 
                                        onPress={hideModal} 
                                        style={styles.closeButton}
                                        buttonColor="#2DD4BF"
                                    >
                                        <Text style={{ fontWeight: '900', color: '#0F172A' }}>CLOSE</Text>
                                    </Button>
                                </View>
                            )}
                        </BlurView>
                    </Modal>
                </Portal>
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
    },
    headerTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
    backButton: { width: 40, height: 40, justifyContent: 'center' },
    headerTitle: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 1 },
    content: { padding: 20 },
    cardWrapper: {
        marginBottom: 15,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: GLASS_BORDER,
    },
    cardBlur: {
        padding: 20,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 15,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: 'rgba(167, 139, 250, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    testName: {
        fontSize: 16,
        fontWeight: '900',
        color: '#FFF',
    },
    hospitalName: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.6)',
        marginTop: 3,
        fontWeight: '600',
    },
    statusBadge: {
        backgroundColor: 'rgba(52, 211, 153, 0.2)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        color: '#34D399',
        fontSize: 10,
        fontWeight: '900',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
        paddingTop: 15,
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        marginLeft: 8,
        fontWeight: '600',
    },
    viewButton: {
        borderRadius: 12,
    },
    modal: {
        margin: 20,
        borderRadius: 30,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    modalBlur: {
        padding: 25,
    },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    modalTitle: { fontSize: 18, fontWeight: '900', color: '#FFF', flex: 1 },
    divider: { marginVertical: 15, backgroundColor: 'rgba(255,255,255,0.1)' },
    resultDetails: { marginBottom: 20 },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    detailLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 13, fontWeight: '600' },
    detailValue: { fontWeight: '900', color: '#FFF', fontSize: 13 },
    viewOnlyBadge: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'center', 
        backgroundColor: 'rgba(45, 212, 191, 0.15)', 
        padding: 12, 
        borderRadius: 16,
        marginTop: 10
    },
    viewOnlyText: { color: '#2DD4BF', fontSize: 11, fontWeight: '900', marginLeft: 10 },
    closeButton: {
        marginTop: 25,
        borderRadius: 15,
    }
});
