import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useSegments } from "expo-router";
import React, { useMemo, useState } from "react";
import { Dimensions, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Avatar, Button, Card, IconButton, Modal, Portal, Text, TextInput, useTheme } from "react-native-paper";
import { BlurView } from "expo-blur";
import DateTimePicker from '@react-native-community/datetimepicker';
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { AnimatedView, COLORS, MainBackground } from "./_components";
import Animated, { FadeInDown } from "react-native-reanimated";

const { width } = Dimensions.get('window');

// Mock Data
const doctors = [
    { id: 1, name: "Dr. Jen Rose", specialty: "Family Medicine", image: "https://i.pravatar.cc/150?u=1", rating: 4.8 },
    { id: 2, name: "Dr. Thomas Sauce", specialty: "Pediatrics", image: "https://i.pravatar.cc/150?u=2", rating: 4.5 },
    { id: 3, name: "Dr. Mike Ross", specialty: "Cardiology", image: "https://i.pravatar.cc/150?u=3", rating: 4.9 },
    { id: 4, name: "Dr. Sarah Lee", specialty: "Dermatology", image: "https://i.pravatar.cc/150?u=4", rating: 4.7 },
];

const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "01:00 PM", "01:30 PM", "02:00 PM"];

const getRelativeMonthYear = (offsetMonths = 0) => {
    const d = new Date();
    d.setMonth(d.getMonth() + offsetMonths);
    return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
};

const upcomingAppointments = [
    { id: 101, doctor: "Dr. Jen Rose", specialty: "Family Medicine", date: getRelativeMonthYear(0), time: "10:00 AM", status: "Confirmed" },
    { id: 102, doctor: "Dr. Mike Ross", specialty: "Cardiology", date: getRelativeMonthYear(1), time: "02:30 PM", status: "Pending" },
];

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

const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

export default function AppointmentsScreen() {
    const theme = useTheme();
    const router = useRouter();
    const segments = useSegments();
    const isPushed = segments.length > 1;

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [bookingModalVisible, setBookingModalVisible] = useState(false);
    const [showPicker, setShowPicker] = useState(false);
    const [reason, setReason] = useState("");

    const dates = useMemo(() => getNextDays(14), []);

    const handleBook = () => setBookingModalVisible(true);
    const confirmBooking = () => {
        setBookingModalVisible(false);
        router.back();
    };

    const onPickerChange = (event: any, date?: Date) => {
        setShowPicker(Platform.OS === 'ios');
        if (date) {
            setSelectedDate(date);
        }
    };

    const CalendarStrip = () => (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.calendarStrip}>
            {dates.map((date, index) => {
                const isSelected = date.toDateString() === selectedDate.toDateString();
                return (
                    <TouchableOpacity
                        key={index}
                        onPress={() => setSelectedDate(date)}
                        style={[styles.dateCardWrapper, isSelected && styles.selectedDateWrapper]}
                    >
                        <BlurView 
                            intensity={isSelected ? 60 : 30} 
                            tint="light" 
                            style={[
                                styles.dateCardBlur, 
                                isSelected && { backgroundColor: 'rgba(45, 212, 191, 0.2)' }
                            ]}
                        >
                            <Text style={[styles.dayName, { color: isSelected ? "#2DD4BF" : "rgba(255,255,255,0.6)" }]}>
                                {date.toLocaleDateString('en-US', { weekday: 'short' })}
                            </Text>
                            <Text style={[styles.dayNumber, { color: isSelected ? "#FFF" : "#FFF" }]}>
                                {date.getDate()}
                            </Text>
                        </BlurView>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );

    return (
        <MainBackground>
            <View style={{ flex: 1, backgroundColor: 'transparent' }}>
                <Animated.View entering={FadeInDown.duration(600)} style={styles.headerContainer}>
                    <BlurView intensity={40} tint="light" style={styles.headerGlass}>
                        <View style={[styles.headerContent, !isPushed && { justifyContent: 'center' }]}>
                            {isPushed && <IconButton icon="arrow-left" iconColor="#FFF" onPress={() => router.back()} />}
                            <Text variant="headlineSmall" style={styles.headerTitle}>Appointments</Text>
                            {isPushed && <IconButton icon="calendar-plus" iconColor="#FFF" onPress={() => { }} />}
                        </View>
                    </BlurView>
                </Animated.View>

                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <AnimatedView delay={100}>
                        <View style={styles.sectionHeader}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text variant="titleMedium" style={styles.sectionTitle}>Select Date</Text>
                                <IconButton icon="calendar-month" iconColor="#2DD4BF" size={20} onPress={() => setShowPicker(true)} />
                            </View>
                            <Text style={styles.selectedMonthText}>
                                {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                            </Text>
                        </View>
                        <CalendarStrip />
                        {showPicker && (
                            <DateTimePicker
                                value={selectedDate}
                                mode="date"
                                display="default"
                                minimumDate={new Date()}
                                onChange={onPickerChange}
                            />
                        )}
                    </AnimatedView>

                    <AnimatedView delay={200} style={{ marginTop: 10 }}>
                        <Text variant="titleMedium" style={styles.sectionTitle}>Available Doctors</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.doctorList}>
                            {doctors.map((doc) => (
                                <TouchableOpacity
                                    key={doc.id}
                                    onPress={() => setSelectedDoctor(doc.id)}
                                    style={[styles.doctorCardWrapper, selectedDoctor === doc.id && styles.selectedDoctorWrapper]}
                                >
                                    <BlurView intensity={30} tint="light" style={styles.doctorCardBlur}>
                                        <Avatar.Icon size={56} icon="account" style={styles.doctorAvatar} color="#FFF" />
                                        <Text style={styles.doctorName} numberOfLines={1}>{doc.name}</Text>
                                        <Text style={styles.doctorSpecialty} numberOfLines={1}>{doc.specialty}</Text>
                                        <View style={styles.ratingContainer}>
                                            <Icon name="star" size={12} color="#FBBF24" />
                                            <Text style={styles.ratingText}>{doc.rating}</Text>
                                        </View>
                                    </BlurView>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </AnimatedView>

                    <AnimatedView delay={300} style={{ marginTop: 10 }}>
                        <Text variant="titleMedium" style={styles.sectionTitle}>Available Slots</Text>
                        <View style={styles.timeGrid}>
                            {timeSlots.map((time, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={() => setSelectedTime(time)}
                                    style={styles.timeSlotWrapper}
                                >
                                    <BlurView 
                                        intensity={selectedTime === time ? 60 : 30} 
                                        tint="light" 
                                        style={[
                                            styles.timeSlotBlur,
                                            selectedTime === time && { backgroundColor: 'rgba(45, 212, 191, 0.4)' }
                                        ]}
                                    >
                                        <Text style={{ color: "#FFF", fontWeight: "900", fontSize: 12 }}>
                                            {time}
                                        </Text>
                                    </BlurView>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </AnimatedView>

                    <AnimatedView delay={400} style={{ marginVertical: 30 }}>
                        <Button
                            mode="contained"
                            onPress={handleBook}
                            disabled={!selectedDoctor || !selectedTime}
                            style={styles.bookButton}
                            buttonColor="#2DD4BF"
                            contentStyle={{ height: 56 }}
                            labelStyle={{ fontSize: 16, fontWeight: '900', letterSpacing: 1 }}
                        >
                            CONFIRM BOOKING
                        </Button>
                    </AnimatedView>

                    <AnimatedView delay={500}>
                        <Text variant="titleMedium" style={styles.sectionTitle}>Upcoming Schedule</Text>
                        {upcomingAppointments.map((appt) => (
                            <View key={appt.id} style={styles.apptCardWrapper}>
                                <BlurView intensity={30} tint="light" style={styles.apptCardBlur}>
                                    <View style={styles.apptHeader}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <View style={styles.iconContainer}>
                                                <Icon name="calendar-check" size={24} color="#2DD4BF" />
                                            </View>
                                            <View style={{ marginLeft: 15 }}>
                                                <Text style={styles.apptDoctor}>{appt.doctor}</Text>
                                                <Text style={styles.apptSpecialty}>{appt.specialty}</Text>
                                            </View>
                                        </View>
                                        <View style={[styles.statusBadge, { backgroundColor: appt.status === 'Confirmed' ? 'rgba(52, 211, 153, 0.2)' : 'rgba(251, 191, 36, 0.2)' }]}>
                                            <Text style={{ color: appt.status === 'Confirmed' ? '#34D399' : '#FBBF24', fontSize: 10, fontWeight: '900' }}>
                                                {appt.status.toUpperCase()}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={styles.apptFooter}>
                                        <View style={styles.footerItem}>
                                            <Icon name="calendar" size={14} color="rgba(255,255,255,0.6)" />
                                            <Text style={styles.footerText}>{appt.date}</Text>
                                        </View>
                                        <View style={styles.footerItem}>
                                            <Icon name="clock-outline" size={14} color="rgba(255,255,255,0.6)" />
                                            <Text style={styles.footerText}>{appt.time}</Text>
                                        </View>
                                    </View>
                                </BlurView>
                            </View>
                        ))}
                    </AnimatedView>
                </ScrollView>

                <Portal>
                    <Modal visible={bookingModalVisible} onDismiss={() => setBookingModalVisible(false)} contentContainerStyle={styles.modal}>
                        <BlurView intensity={100} tint="dark" style={styles.modalBlur}>
                            <Text variant="titleLarge" style={styles.modalTitle}>Confirm Booking</Text>
                            <View style={styles.summaryBox}>
                                <Text style={styles.summaryText}><Text style={styles.summaryLabel}>Doctor: </Text>{doctors.find(d => d.id === selectedDoctor)?.name}</Text>
                                <Text style={styles.summaryText}><Text style={styles.summaryLabel}>Date: </Text>{selectedDate.toDateString()}</Text>
                                <Text style={styles.summaryText}><Text style={styles.summaryLabel}>Time: </Text>{selectedTime}</Text>
                            </View>
                            <TextInput
                                label="Reason for Visit"
                                mode="outlined"
                                multiline
                                numberOfLines={3}
                                value={reason}
                                onChangeText={setReason}
                                style={styles.textInput}
                                outlineColor="rgba(255,255,255,0.2)"
                                activeOutlineColor="#2DD4BF"
                                textColor="#FFF"
                                theme={{ colors: { onSurfaceVariant: 'rgba(255,255,255,0.6)' } }}
                            />
                            <Button mode="contained" onPress={confirmBooking} style={styles.modalButton} buttonColor="#2DD4BF" contentStyle={{ height: 50 }}>
                                <Text style={{ fontWeight: '900', color: '#0F172A' }}>CONFIRM</Text>
                            </Button>
                            <Button mode="text" onPress={() => setBookingModalVisible(false)} textColor="rgba(255,255,255,0.6)">CANCEL</Button>
                        </BlurView>
                    </Modal>
                </Portal>
            </View>
        </MainBackground>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        marginBottom: 10,
    },
    headerGlass: {
        paddingTop: 50,
        paddingBottom: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderBottomWidth: 1,
        borderBottomColor: GLASS_BORDER,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
    },
    headerTitle: {
        color: "#FFF",
        fontWeight: "900",
        letterSpacing: 1,
    },
    content: {
        padding: 20,
        paddingBottom: 100,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontWeight: '900',
        color: '#FFF',
        fontSize: 14,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
    },
    selectedMonthText: {
        color: '#2DD4BF',
        fontWeight: '900',
        fontSize: 12,
        letterSpacing: 0.5,
    },
    calendarStrip: {
        paddingBottom: 15,
    },
    dateCardWrapper: {
        width: 65,
        height: 90,
        borderRadius: 20,
        marginRight: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: GLASS_BORDER,
    },
    selectedDateWrapper: {
        borderColor: '#2DD4BF',
        borderWidth: 2,
    },
    dateCardBlur: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dayName: {
        fontSize: 11,
        fontWeight: '800',
        marginBottom: 5,
        textTransform: 'uppercase',
    },
    dayNumber: {
        fontSize: 24,
        fontWeight: '900',
    },
    doctorList: {
        paddingBottom: 15,
    },
    doctorCardWrapper: {
        width: 150,
        borderRadius: 24,
        marginRight: 15,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: GLASS_BORDER,
    },
    selectedDoctorWrapper: {
        borderColor: '#2DD4BF',
        borderWidth: 2,
    },
    doctorCardBlur: {
        padding: 20,
        alignItems: 'center',
    },
    doctorAvatar: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    doctorName: {
        marginTop: 15,
        fontWeight: '900',
        fontSize: 14,
        color: '#FFF',
    },
    doctorSpecialty: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.6)',
        marginTop: 5,
        fontWeight: '600',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        backgroundColor: 'rgba(251,191,36,0.15)',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 12,
    },
    ratingText: {
        fontSize: 10,
        marginLeft: 4,
        fontWeight: '900',
        color: '#FBBF24',
    },
    timeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    timeSlotWrapper: {
        width: '23%',
        height: 48,
        borderRadius: 15,
        marginBottom: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: GLASS_BORDER,
    },
    timeSlotBlur: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bookButton: {
        borderRadius: 20,
        elevation: 8,
        shadowColor: '#2DD4BF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    apptCardWrapper: {
        marginBottom: 15,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: GLASS_BORDER,
    },
    apptCardBlur: {
        padding: 20,
    },
    apptHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
        paddingBottom: 15,
        marginBottom: 15,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 16,
        backgroundColor: 'rgba(45, 212, 191, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    apptDoctor: {
        fontSize: 16,
        fontWeight: '900',
        color: '#FFF',
    },
    apptSpecialty: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.6)',
        marginTop: 3,
        fontWeight: '600',
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    apptFooter: {
        flexDirection: 'row',
        gap: 20,
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
        marginLeft: 8,
        fontWeight: '700',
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
    modalTitle: {
        marginBottom: 20, 
        fontWeight: '900', 
        color: '#FFF',
        textAlign: 'center',
        letterSpacing: 1,
    },
    summaryBox: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 20,
        borderRadius: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    summaryText: {
        fontSize: 14,
        color: '#FFF',
        marginBottom: 10,
    },
    summaryLabel: {
        fontWeight: '900',
        color: 'rgba(255,255,255,0.6)',
    },
    textInput: {
        marginBottom: 25, 
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    modalButton: {
        marginBottom: 15, 
        borderRadius: 15,
    }
});
