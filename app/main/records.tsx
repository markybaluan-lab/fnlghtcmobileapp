import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View, FlatList, Dimensions } from "react-native";
import { Card, IconButton, Text, useTheme, Avatar } from "react-native-paper";
import { BlurView } from "expo-blur";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { COLORS, MainBackground, AnimatedView } from "./_components";
import Animated, { FadeInDown } from "react-native-reanimated";

const { width } = Dimensions.get('window');
const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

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

    const renderRecord = ({ item, index }: { item: any; index: number }) => (
        <AnimatedView delay={index * 100}>
            <View style={styles.recordCard}>
                <BlurView intensity={30} tint="light" style={styles.recordContent}>
                    <View style={styles.recordHeader}>
                        <View style={styles.typeBadge}>
                            <Icon name={getIcon(item.type) as any} size={16} color="#2DD4BF" />
                            <Text style={styles.typeText}>{item.type}</Text>
                        </View>
                        <Text style={styles.dateText}>{item.date}</Text>
                    </View>
                    
                    <Text style={styles.recordTitle}>{item.diagnosis || item.test || item.medicine}</Text>
                    
                    <View style={styles.recordFooter}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Avatar.Text 
                                size={24} 
                                label={item.doctor.substring(4, 5)} 
                                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} 
                                color="#FFF" 
                            />
                            <Text style={styles.doctorName}>{item.doctor}</Text>
                        </View>
                    </View>
                </BlurView>
            </View>
        </AnimatedView>
    );

    return (
        <MainBackground>
            <View style={styles.container}>
                <Animated.View entering={FadeInDown.duration(600)} style={styles.headerContainer}>
                    <BlurView intensity={40} tint="light" style={styles.headerGlass}>
                        <View style={styles.headerContent}>
                            <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
                            <Text style={styles.headerTitle}>Medical Records</Text>
                            <IconButton icon="filter-variant" iconColor="#fff" onPress={() => {}} />
                        </View>
                        <View style={styles.summaryCard}>
                            <Text style={styles.summaryCardLabel}>TOTAL RECORDS FOUND</Text>
                            <Text style={styles.summaryCardValue}>14 Active Files</Text>
                        </View>
                    </BlurView>
                </Animated.View>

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
        paddingHorizontal: 20,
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
    headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
    headerTitle: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 1 },
    summaryCard: { 
        padding: 20, 
        borderRadius: 20, 
        borderWidth: 1, 
        borderColor: 'rgba(255,255,255,0.2)',
        backgroundColor: 'rgba(0,0,0,0.1)',
        alignItems: 'center',
    },
    summaryCardLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
    summaryCardValue: { color: '#FFF', fontSize: 28, fontWeight: '900', marginTop: 5 },
    main: { flex: 1, padding: 20 },
    sectionTitle: { fontSize: 12, fontWeight: '900', color: '#FFF', letterSpacing: 1.5, marginBottom: 15, textAlign: 'center' },
    recordCard: { marginBottom: 15, borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: GLASS_BORDER },
    recordContent: { padding: 20 },
    recordHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    typeBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, backgroundColor: 'rgba(45, 212, 191, 0.15)' },
    typeText: { fontSize: 10, fontWeight: '900', color: '#2DD4BF', marginLeft: 6, letterSpacing: 1 },
    dateText: { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '600' },
    recordTitle: { fontSize: 18, fontWeight: '900', color: '#FFF', marginBottom: 15 },
    recordFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)', paddingTop: 15 },
    doctorName: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginLeft: 10, fontWeight: '700' },
});
