import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View, FlatList } from "react-native";
import { Card, IconButton, Text, useTheme, Avatar } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { COLORS } from "./_components";

const medicalRecords = [
    { id: 1, type: "CONSULTATION", date: "Oct 24, 2025", doctor: "Dr. Maria Santos", hospital: "Far North Luzon General Hospital", diagnosis: "Acute Nasopharyngitis", status: "Completed" },
    { id: 2, type: "LABORATORY", date: "Oct 20, 2025", doctor: "Dr. Jose Rizal", hospital: "Far North Luzon General Hospital", test: "Complete Blood Count", status: "Ready" },
    { id: 3, type: "PRESCRIPTION", date: "Oct 15, 2025", doctor: "Dr. Maria Santos", hospital: "Far North Luzon General Hospital", medicine: "Amoxicillin 500mg", status: "Active" },
];

export default function RecordsScreen() {
    const theme = useTheme();
    const router = useRouter();

    const getIcon = (type: string) => {
       switch(type) {
           case "CONSULTATION": return "doctor";
           case "LABORATORY": return "flask-outline";
           case "PRESCRIPTION": return "pill";
           default: return "file-document-outline";
       }
    };

    const renderRecord = ({ item }: { item: any }) => (
        <Card style={styles.recordCard}>
            <Card.Content style={styles.recordContent}>
                <View style={styles.recordHeader}>
                    <View style={[styles.typeBadge, { backgroundColor: COLORS.primary + '15' }]}>
                        <Icon name={getIcon(item.type) as any} size={16} color={COLORS.primary} />
                        <Text style={styles.typeText}>{item.type}</Text>
                    </View>
                    <Text style={styles.dateText}>{item.date}</Text>
                </View>
                
                <Text style={styles.recordTitle}>{item.diagnosis || item.test || item.medicine}</Text>
                
                <View style={styles.recordFooter}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                         <Avatar.Text size={24} label={item.doctor.substring(4, 5)} style={{ backgroundColor: COLORS.slate + '20' }} color={COLORS.slate} />
                         <Text style={styles.doctorName}>{item.doctor}</Text>
                    </View>
                    <IconButton icon="chevron-right" size={20} iconColor={COLORS.slate} onPress={() => {}} />
                </View>
            </Card.Content>
        </Card>
    );

    return (
        <View style={styles.container}>
            <LinearGradient colors={["#0D9488", "#0F172A"]} style={styles.header}>
                <View style={styles.headerContent}>
                    <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
                    <Text style={styles.headerTitle}>Medical Records</Text>
                    <IconButton icon="filter-variant" iconColor="#fff" />
                </View>
                <View style={[styles.summaryCard, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
                    <Text style={{ color: '#fff', fontSize: 13, opacity: 0.8 }}>TOTAL RECORDS FOUND</Text>
                    <Text style={{ color: '#fff', fontSize: 24, fontWeight: 'bold' }}>14 Active Files</Text>
                </View>
            </LinearGradient>

            <View style={styles.main}>
                <Text style={styles.sectionTitle}>TIMELINE VIEW</Text>
                <FlatList
                    data={medicalRecords}
                    renderItem={renderRecord}
                    keyExtractor={item => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: { height: 220, paddingHorizontal: 16, paddingTop: 40, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
    headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
    headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
    summaryCard: { padding: 16, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    main: { flex: 1, padding: 20 },
    sectionTitle: { fontSize: 11, fontWeight: 'bold', color: COLORS.primary, letterSpacing: 2, marginBottom: 16 },
    recordCard: { marginBottom: 12, borderRadius: 20, backgroundColor: '#fff', elevation: 2 },
    recordContent: { paddingBottom: 8 },
    recordHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    typeBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
    typeText: { fontSize: 10, fontWeight: 'bold', color: COLORS.primary, marginLeft: 6, letterSpacing: 0.5 },
    dateText: { fontSize: 12, color: COLORS.slate },
    recordTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.secondary, marginBottom: 16 },
    recordFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, borderTopWidth: 0.5, borderTopColor: '#f1f5f9', paddingTop: 8 },
    doctorName: { fontSize: 13, color: COLORS.slate, marginLeft: 8 },
});
