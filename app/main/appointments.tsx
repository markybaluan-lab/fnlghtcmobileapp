import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useSegments } from "expo-router";
import React, { useMemo, useState } from "react";
import { Dimensions, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Avatar, Button, IconButton, Modal, Portal, Text, TextInput, useTheme } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { AnimatedView } from "./_components";

const screenWidth = Dimensions.get("window").width;

// Mock Data
const doctors = [
    { id: 1, name: "Dr. Jen Rose", specialty: "Family Medicine", image: "https://i.pravatar.cc/150?u=1", rating: 4.8 },
    { id: 2, name: "Dr. Thomas Sauce", specialty: "Pediatrics", image: "https://i.pravatar.cc/150?u=2", rating: 4.5 },
    { id: 3, name: "Dr. Mike Ross", specialty: "Cardiology", image: "https://i.pravatar.cc/150?u=3", rating: 4.9 },
    { id: 4, name: "Dr. Sarah Lee", specialty: "Dermatology", image: "https://i.pravatar.cc/150?u=4", rating: 4.7 },
];

const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "01:00 PM", "01:30 PM", "02:00 PM"];

const upcomingAppointments = [
    { id: 101, doctor: "Dr. Jen Rose", specialty: "Family Medicine", date: "Oct 24, 2024", time: "10:00 AM", status: "Confirmed" },
    { id: 102, doctor: "Dr. Mike Ross", specialty: "Cardiology", date: "Nov 05, 2024", time: "02:30 PM", status: "Pending" },
];

// Helper to get dates
const getNextDays = (days: number) => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < days; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        dates.push(date);
    }
    return dates;
};

export default function AppointmentsScreen() {
    const theme = useTheme();
    const router = useRouter();
    const segments = useSegments();
    const isPushed = segments[segments.length - 1] === 'appointments';

    const [selectedDate, setSelectedDate] = useState(0);
    const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [bookingModalVisible, setBookingModalVisible] = useState(false);
    const [reason, setReason] = useState("");

    const dates = useMemo(() => getNextDays(14), []);

    const handleBook = () => {
        setBookingModalVisible(true);
    };

    const confirmBooking = () => {
        setBookingModalVisible(false);
        router.back();
    };

    const CalendarStrip = () => (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.calendarStrip}>
            {dates.map((date, index) => {
                const isSelected = selectedDate === index;
                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                const dayNumber = date.getDate();

                return (
                    <TouchableOpacity
                        key={index}
                        onPress={() => setSelectedDate(index)}
                        style={[
                            styles.dateCard,
                            {
                                backgroundColor: isSelected ? "#2563EB" : "#FFF",
                                borderColor: isSelected ? "#2563EB" : "#E2E8F0"
                            }
                        ]}
                    >
                        <Text style={[styles.dayName, { color: isSelected ? "#FFF" : "#64748B" }]}>
                            {dayName}
                        </Text>
                        <Text style={[styles.dayNumber, { color: isSelected ? "#FFF" : "#0F172A" }]}>
                            {dayNumber}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );

    return (
        <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
            <LinearGradient
                colors={["#0F172A", "#1E293B"]}
                style={styles.header}
            >
                <View style={[styles.headerContent, !isPushed && { justifyContent: 'center' }]}>
                    {isPushed && <IconButton icon="arrow-left" iconColor="#FFF" onPress={() => router.back()} />}
                    <Text variant="headlineSmall" style={{ color: "#FFF", fontWeight: "bold" }}>Appointments</Text>
                    {isPushed && <IconButton icon="calendar-plus" iconColor="#FFF" onPress={() => { }} />}
                </View>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <AnimatedView delay={100}>
                    <View style={styles.sectionHeader}>
                        <Text variant="titleMedium" style={styles.sectionTitle}>Select Date</Text>
                        <Text style={{ color: '#2563EB', fontWeight: 'bold' }}>October 2024</Text>
                    </View>
                    <CalendarStrip />
                </AnimatedView>

                <AnimatedView delay={200}>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Available Doctors</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.doctorList}>
                        {doctors.map((doc) => (
                            <TouchableOpacity
                                key={doc.id}
                                onPress={() => setSelectedDoctor(doc.id)}
                                style={[
                                    styles.doctorCard,
                                    selectedDoctor === doc.id && { borderColor: "#2563EB", borderWidth: 2, backgroundColor: "#EFF6FF" }
                                ]}
                            >
                                <Avatar.Image size={56} source={{ uri: doc.image }} />
                                <Text style={styles.doctorName} numberOfLines={1}>{doc.name}</Text>
                                <Text style={styles.doctorSpecialty} numberOfLines={1}>{doc.specialty}</Text>
                                <View style={styles.ratingContainer}>
                                    <Icon name="star" size={14} color="#F59E0B" />
                                    <Text style={styles.ratingText}>{doc.rating}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </AnimatedView>

                <AnimatedView delay={300}>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Available Slots</Text>
                    <View style={styles.timeGrid}>
                        {timeSlots.map((time, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => setSelectedTime(time)}
                                style={[
                                    styles.timeSlot,
                                    selectedTime === time ?
                                        { backgroundColor: "#2563EB", borderColor: "#2563EB" } :
                                        { backgroundColor: "#FFF", borderColor: "#E2E8F0" }
                                ]}
                            >
                                <Text style={{ color: selectedTime === time ? "#FFF" : "#475569", fontWeight: selectedTime === time ? "600" : "400" }}>
                                    {time}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </AnimatedView>

                <AnimatedView delay={400} style={{ marginVertical: 24 }}>
                    <Button
                        mode="contained"
                        onPress={handleBook}
                        disabled={!selectedDoctor || !selectedTime}
                        style={styles.bookButton}
                        buttonColor="#2563EB"
                        contentStyle={{ height: 50 }}
                        labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
                    >
                        Book Appointment
                    </Button>
                </AnimatedView>

                <AnimatedView delay={500}>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Upcoming Appointments</Text>
                    {upcomingAppointments.map((appt) => (
                        <View key={appt.id} style={styles.apptCard}>
                            <View style={styles.apptHeader}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={styles.iconContainer}>
                                        <Icon name="calendar-check" size={24} color="#2563EB" />
                                    </View>
                                    <View style={{ marginLeft: 12 }}>
                                        <Text style={styles.apptDoctor}>{appt.doctor}</Text>
                                        <Text style={styles.apptSpecialty}>{appt.specialty}</Text>
                                    </View>
                                </View>
                                <View style={[styles.statusBadge, { backgroundColor: appt.status === 'Confirmed' ? '#10B98115' : '#F59E0B15' }]}>
                                    <Text style={{ color: appt.status === 'Confirmed' ? '#10B981' : '#F59E0B', fontSize: 12, fontWeight: 'bold' }}>
                                        {appt.status}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.apptFooter}>
                                <View style={styles.footerItem}>
                                    <Icon name="calendar" size={16} color="#64748B" />
                                    <Text style={styles.footerText}>{appt.date}</Text>
                                </View>
                                <View style={styles.footerItem}>
                                    <Icon name="clock-outline" size={16} color="#64748B" />
                                    <Text style={styles.footerText}>{appt.time}</Text>
                                </View>
                            </View>
                        </View>
                    ))}
                </AnimatedView>
            </ScrollView>

            <Portal>
                <Modal visible={bookingModalVisible} onDismiss={() => setBookingModalVisible(false)} contentContainerStyle={styles.modal}>
                    <Text variant="titleLarge" style={{ marginBottom: 16, fontWeight: 'bold', color: '#0F172A' }}>Confirm Booking</Text>

                    <View style={styles.summaryBox}>
                        <Text style={styles.summaryText}>
                            <Text style={styles.summaryLabel}>Doctor: </Text>
                            {doctors.find(d => d.id === selectedDoctor)?.name}
                        </Text>
                        <Text style={styles.summaryText}>
                            <Text style={styles.summaryLabel}>Date: </Text>
                            {dates[selectedDate]?.toDateString()}
                        </Text>
                        <Text style={styles.summaryText}>
                            <Text style={styles.summaryLabel}>Time: </Text>
                            {selectedTime}
                        </Text>
                    </View>

                    <TextInput
                        label="Reason for Visit"
                        mode="outlined"
                        multiline
                        numberOfLines={3}
                        value={reason}
                        onChangeText={setReason}
                        style={{ marginBottom: 24, backgroundColor: '#FFF' }}
                        outlineColor="#CBD5E1"
                        activeOutlineColor="#2563EB"
                    />

                    <Button mode="contained" onPress={confirmBooking} style={{ marginBottom: 12, borderRadius: 12 }} buttonColor="#2563EB" contentStyle={{ height: 48 }}>
                        Confirm Appointment
                    </Button>
                    <Button mode="text" onPress={() => setBookingModalVisible(false)} textColor="#64748B">
                        Cancel
                    </Button>
                </Modal>
            </Portal>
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
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 12,
    },
    calendarStrip: {
        paddingBottom: 16,
    },
    dateCard: {
        width: 64,
        height: 84,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
        borderWidth: 1,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    dayName: {
        fontSize: 13,
        fontWeight: '500',
        marginBottom: 4,
    },
    dayNumber: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    doctorList: {
        paddingBottom: 16,
    },
    doctorCard: {
        width: 130,
        padding: 16,
        borderRadius: 16,
        backgroundColor: '#FFF',
        alignItems: 'center',
        marginRight: 12,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    doctorName: {
        marginTop: 12,
        fontWeight: 'bold',
        fontSize: 14,
        color: '#0F172A',
        textAlign: 'center',
    },
    doctorSpecialty: {
        fontSize: 11,
        color: '#64748B',
        textAlign: 'center',
        marginTop: 4,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
        backgroundColor: '#FFFBEB',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 8,
    },
    ratingText: {
        fontSize: 11,
        marginLeft: 4,
        fontWeight: 'bold',
        color: '#B45309',
    },
    timeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    timeSlot: {
        width: '23%',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
    },
    bookButton: {
        borderRadius: 14,
        elevation: 3,
    },
    apptCard: {
        marginBottom: 12,
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    apptHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        paddingBottom: 12,
        marginBottom: 12,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: '#EFF6FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    apptDoctor: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0F172A',
    },
    apptSpecialty: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    apptFooter: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 16,
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 13,
        color: '#475569',
        marginLeft: 6,
        fontWeight: '500',
    },
    modal: {
        backgroundColor: 'white',
        padding: 24,
        margin: 20,
        borderRadius: 24,
    },
    summaryBox: {
        backgroundColor: '#F8FAFC',
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    summaryText: {
        fontSize: 14,
        color: '#0F172A',
        marginBottom: 8,
    },
    summaryLabel: {
        fontWeight: 'bold',
        color: '#64748B',
    }
});
