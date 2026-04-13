import DateTimePicker from "@react-native-community/datetimepicker";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import { Alert, Dimensions, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { ActivityIndicator, Avatar, Button, IconButton, Modal, Portal, Text, TextInput, useTheme } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { APPOINTMENT_ENDPOINTS } from "./_config";
import { AppSettingsContext } from "./_context";

const screenWidth = Dimensions.get("window").width;

export default function AppointmentsScreen() {
    const theme = useTheme();
    const router = useRouter();
    const { userId } = useContext(AppSettingsContext) as any;
    const [appointments, setAppointments] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (userId) fetchAppointments();
    }, [userId]);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const res = await axios.get(APPOINTMENT_ENDPOINTS.getPatientAppointments(userId));
            if (res.data.success) {
                setAppointments(res.data.data.map((a: any) => ({
                    id: a.id,
                    doctor: a.doctor.fullName,
                    date: new Date(a.appointmentDate).toLocaleDateString(),
                    time: new Date(a.appointmentDate).toLocaleTimeString(),
                    status: a.status
                })));
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#000' }}>
            <LinearGradient colors={["#0D9488", "#0F172A"]} style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Icon name="arrow-left" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Appointments</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>Schedule New</Text>
                <Button mode="contained" icon="plus" style={styles.newBtn} onPress={() => {}}>NEW APPOINTMENT</Button>

                <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Your Schedule</Text>
                {loading ? <ActivityIndicator /> : appointments.map(a => (
                    <Card key={a.id} style={styles.card}>
                        <Card.Content>
                            <Text style={{ fontWeight: 'bold' }}>{a.doctor}</Text>
                            <Text>{a.date} - {a.time}</Text>
                            <Text style={{ color: theme.colors.primary }}>{a.status}</Text>
                        </Card.Content>
                    </Card>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    header: { height: 120, justifyContent: 'center', paddingHorizontal: 20, paddingTop: 40 },
    headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 10 },
    content: { padding: 20 },
    sectionTitle: { color: '#94a3b8', fontSize: 12, fontWeight: 'bold', marginBottom: 10, textTransform: 'uppercase' },
    newBtn: { borderRadius: 12 },
    card: { marginBottom: 12, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.05)' },
});

function Card({ children, style }: any) {
    return <View style={[style, { padding: 15 }]}>{children}</View>;
}
Card.Content = ({ children }: any) => <View>{children}</View>;
