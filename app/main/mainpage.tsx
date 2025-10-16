import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import {
    ActivityIndicator,
    Appbar,
    Button,
    Card,
    List,
    MD3DarkTheme,
    MD3LightTheme,
    Provider as PaperProvider,
    Switch,
    Text,
    TextInput,
    useTheme,
} from 'react-native-paper';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// --- Contexts ---
const AppSettingsContext = createContext({
    isDarkTheme: false,
    toggleTheme: () => {},
    notificationSettings: { newAdmissions: true, criticalAlerts: true, systemUpdates: false },
    setNotificationSetting: (_key: string, _value: boolean) => {},
});

// --- Data Simulation (same as before) ---
const initialData = {
    patients: [
        { id: 101, name: "Sven Kanor", age: 45, status: "Admitted", dept: "Cardiology", room: "302A", lastVisit: "2024-10-14", condition: "Stable angina, post-procedure monitoring." },
        { id: 102, name: "Mit Su Bit Chi", age: 72, status: "Critical", dept: "ICU", room: "ICU-4", lastVisit: "2024-10-15", condition: "Post-operative infection, requires immediate attention." },
        { id: 103, name: "Maya Pay", age: 28, status: "Discharged", dept: "Maternity", room: "501B", lastVisit: "2024-10-12", condition: "Newborn check-up and mother care instructions." },
        { id: 104, name: "Cash Lee", age: 60, status: "Admitted", dept: "Oncology", room: "410C", lastVisit: "2024-10-13", condition: "Chemotherapy cycle 3, stable." },
    ],
    doctors: [
        { id: 201, name: "Dr. Jen Rose", specialization: "Family Medicine", phone: "+63921-6968-130", email: "fammed@fnlghtc.doh.gov.ph", status: "Available", appointmentCount: 8, rating: 4.8 },
        { id: 202, name: "Dr. Thomas Sauce", specialization: "Pediatrics", phone: "+93918-1955-144", email: "thomas@fnlghtc.doh.gov.ph", status: "Busy", appointmentCount: 12, rating: 4.5 },
    ],
    appointments: 42,
    metrics: {
        admitted: 169,
        critical: 18,
        doctorsOnShift: 50,
    }
};

// --- Reusable Animated Component ---
const AnimatedView = ({ children, style, delay = 0, from = 'bottom' }: { children: React.ReactNode; style?: any; delay?: number; from?: 'bottom' | 'left' }) => {
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(from === 'bottom' ? 20 : 0);
    const translateX = useSharedValue(from === 'left' ? -50 : 0);

    useEffect(() => {
        opacity.value = withDelay(delay, withTiming(1, { duration: 400 }));
        if (from === 'bottom') {
            translateY.value = withDelay(delay, withTiming(0, { duration: 400 }));
        } else {
            translateX.value = withDelay(delay, withTiming(0, { duration: 500 }));
        }
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ translateY: translateY.value }, { translateX: translateX.value }],
    }));

    return <Animated.View style={[animatedStyle, style]}>{children}</Animated.View>;
};


// --- Screen Components ---

const DashboardScreen = ({ onNavigate }: { onNavigate: (screen: string, data?: any) => void }) => {
    const { metrics, appointments, patients, doctors } = initialData;
    const theme = useTheme();

    const summaryCards = [
        { title: "Admitted Patients", value: metrics.admitted, icon: "account-group-outline", color: theme.colors.primary, key: 1, delay: 0, screen: 'patientList' },
        { title: "Critical Cases", value: metrics.critical, icon: "heart-pulse", color: theme.colors.error, key: 2, delay: 100, screen: 'patientList' },
        { title: "Doctors on Shift", value: metrics.doctorsOnShift, icon: "stethoscope", color: '#22c55e', key: 3, delay: 200, screen: 'doctorProfile' },
        { title: "Today's Appointments", value: appointments, icon: "calendar", color: '#f59e0b', key: 4, delay: 300, screen: 'patientList' },
    ];

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.colors.background }]}>
            <AnimatedView from="left">
                <Text variant="titleLarge" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>DASHBOARD</Text>
                <View style={styles.cardGrid}>
                    {summaryCards.map(card => (
                        <AnimatedView key={card.key} style={styles.cardContainer} delay={card.delay}>
                            <Card
                                style={[styles.summaryCard, { backgroundColor: theme.colors.surface, borderBottomColor: card.color, borderBottomWidth: 4 }]}
                                onPress={() => onNavigate(card.screen, card.key === 3 ? doctors[0] : null)}
                            >
                                <Card.Content>
                                    <View style={styles.cardHeader}>
                                        <Text variant="titleSmall" style={[styles.cardTitle, { color: theme.colors.onSurfaceVariant }]}>{card.title}</Text>
                                        <Icon name={card.icon} size={24} color={card.color} />
                                    </View>
                                    <Text variant="headlineSmall" style={[styles.cardValue, { color: theme.colors.onSurface }]}>{card.value}</Text>
                                </Card.Content>
                            </Card>
                        </AnimatedView>
                    ))}
                </View>

                <Text variant="titleLarge" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Latest Admissions</Text>
                {patients.slice(0, 3).map((patient, index) => (
                    <AnimatedView key={patient.id} delay={400 + index * 100}>
                        <Card style={[styles.listItemCard, { backgroundColor: theme.colors.surfaceVariant }]} onPress={() => onNavigate('patientList', null)}>
                            <Card.Title
                                title={patient.name}
                                subtitle={`${patient.dept} - ${patient.room}`}
                                titleStyle={{ color: theme.colors.onSurface }}
                                subtitleStyle={{ color: theme.colors.onSurfaceVariant }}
                                right={(props) => <Text {...props} style={{ alignSelf: 'center', marginRight: 16, color: patient.status === 'Critical' ? theme.colors.error : theme.colors.onSurfaceVariant }}>{patient.status}</Text>}
                            />
                        </Card>
                    </AnimatedView>
                ))}
                <AnimatedView delay={800}>
                    <Button mode="contained" onPress={() => onNavigate('patientList', null)} style={styles.fullWidthButton}>
                        View All Patients
                    </Button>
                </AnimatedView>
            </AnimatedView>
        </ScrollView>
    );
};

const PatientListScreen = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const { patients } = initialData;
    const theme = useTheme();

    const filteredPatients = useMemo(() =>
        patients.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.dept.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.id.toString().includes(searchTerm)
        ), [searchTerm, patients]);

    const handleRefresh = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1000);
    };

    const getStatusStyle = (status: string) => {
        if (status === 'Critical') return { bg: theme.colors.errorContainer, text: theme.colors.onErrorContainer };
        if (status === 'Admitted') return { bg: theme.colors.primaryContainer, text: theme.colors.onPrimaryContainer };
        return { bg: theme.colors.secondaryContainer, text: theme.colors.onSecondaryContainer };
    };

    return (
        <AnimatedView from="left" style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <View style={[styles.searchContainer, { backgroundColor: theme.colors.surface }]}>
                <TextInput
                    label="Search by name, ID, or department..."
                    value={searchTerm}
                    onChangeText={setSearchTerm}
                    mode="outlined"
                    style={{ flex: 1 }}
                    left={<TextInput.Icon icon="magnify" />}
                />
                <TouchableOpacity onPress={handleRefresh} style={styles.refreshButton}>
                    {loading ? <ActivityIndicator /> : <Icon name="refresh" size={24} color={theme.colors.primary} />}
                </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.container}>
                {filteredPatients.map((patient, index) => {
                    const statusStyle = getStatusStyle(patient.status);
                    return (
                        <AnimatedView key={patient.id} delay={index * 50}>
                            <Card style={[styles.patientCard, { borderLeftColor: theme.colors.primary, backgroundColor: theme.colors.surface }]}>
                                <Card.Content>
                                    <View style={styles.cardHeader}>
                                        <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>{patient.name} ({patient.age})</Text>
                                        <Text style={[styles.statusBadge, { backgroundColor: statusStyle.bg, color: statusStyle.text }]}>{patient.status}</Text>
                                    </View>
                                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>ID: #{patient.id} | Room: {patient.room}</Text>
                                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Dept: {patient.dept} | Last Visit: {patient.lastVisit}</Text>
                                    <Text variant="bodySmall" style={{ marginTop: 4, fontStyle: 'italic', color: theme.colors.onSurfaceVariant }}>Notes: {patient.condition}</Text>
                                </Card.Content>
                            </Card>
                        </AnimatedView>
                    );
                })}
                {filteredPatients.length === 0 && (
                    <View style={styles.emptyState}>
                        <Text style={{ color: theme.colors.onSurface }}>No patients found matching "{searchTerm}".</Text>
                    </View>
                )}
            </ScrollView>
        </AnimatedView>
    );
};

const DoctorProfileScreen = ({ doctor }: { doctor: any }) => {
    const theme = useTheme();
    if (!doctor) return <View style={styles.emptyState}><Text>No doctor selected.</Text></View>;

    const { name, specialization, status, phone, email, appointmentCount, rating } = doctor;
    const statusStyle = status === 'Available' ? { bg: '#dcfce7', text: '#166534' } : { bg: theme.colors.errorContainer, text: theme.colors.onErrorContainer };

    const DetailRow = ({ label, value, delay }: { label: string; value: string; delay: number }) => (
        <AnimatedView delay={delay}>
            <View style={[styles.detailRow, { backgroundColor: theme.colors.surfaceVariant }]}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>{label}</Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>{value}</Text>
            </View>
        </AnimatedView>
    );

    const MetricBox = ({ icon, value, label, delay }: { icon: string; value: number | string; label: string; delay: number }) => (
        <AnimatedView delay={delay} style={[styles.metricBox, { backgroundColor: theme.colors.primaryContainer }]}>
            <Icon name={icon} size={28} color={theme.colors.primary} />
            <Text variant="headlineSmall" style={{ color: theme.colors.primary }}>{value}</Text>
            <Text variant="labelSmall" style={{ color: theme.colors.primary }}>{label}</Text>
        </AnimatedView>
    );

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.colors.background }]}>
            <AnimatedView from="left">
                <Card style={[styles.profileCard, { backgroundColor: theme.colors.surface }]}>
                    <Card.Content>
                        <AnimatedView delay={0} style={[styles.profileHeader, { borderBottomColor: theme.colors.outline }]}>
                            <View style={[styles.profileAvatar, { backgroundColor: theme.colors.primaryContainer, borderColor: theme.colors.primaryContainer }]}>
                                <Icon name="stethoscope" size={40} color={theme.colors.primary} />
                            </View>
                            <AnimatedView delay={100}><Text variant="headlineSmall" style={{ color: theme.colors.onSurface }}>{name}</Text></AnimatedView>
                            <AnimatedView delay={200}><Text variant="titleMedium" style={{ color: theme.colors.primary }}>{specialization}</Text></AnimatedView>
                            <AnimatedView delay={300}>
                                <Text style={[styles.statusBadge, { backgroundColor: statusStyle.bg, color: statusStyle.text, marginTop: 8 }]}>{status}</Text>
                            </AnimatedView>
                        </AnimatedView>

                        <DetailRow label="Contact Phone" value={phone} delay={400} />
                        <DetailRow label="Email" value={email} delay={500} />

                        <View style={[styles.metricContainer, { borderTopColor: theme.colors.outline }]}>
                            <MetricBox icon="calendar-check" value={appointmentCount} label="Today's Appts" delay={600} />
                            <MetricBox icon="star-circle" value={rating} label="Avg. Rating" delay={700} />
                        </View>

                        <AnimatedView delay={800}>
                            <Button mode="contained" style={styles.fullWidthButton}>Assign Task</Button>
                        </AnimatedView>
                    </Card.Content>
                </Card>
            </AnimatedView>
        </ScrollView>
    );
};

const SettingsScreen = () => {
    const { isDarkTheme, toggleTheme, notificationSettings, setNotificationSetting } = useContext(AppSettingsContext);
    const theme = useTheme();

    return (
        <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <List.Section title="Appearance">
                <List.Item
                    title="Dark Mode"
                    left={() => <List.Icon icon="theme-light-dark" />}
                    right={() => <Switch value={isDarkTheme} onValueChange={toggleTheme} />}
                />
            </List.Section>
            <List.Section title="Notifications">
                <List.Item
                    title="New Admissions"
                    left={() => <List.Icon icon="account-plus" />}
                    right={() => <Switch value={notificationSettings.newAdmissions} onValueChange={(v) => setNotificationSetting('newAdmissions', v)} />}
                />
                <List.Item
                    title="Critical Alerts"
                    left={() => <List.Icon icon="alert-circle" />}
                    right={() => <Switch value={notificationSettings.criticalAlerts} onValueChange={(v) => setNotificationSetting('criticalAlerts', v)} />}
                />
                <List.Item
                    title="System Updates"
                    left={() => <List.Icon icon="cellphone-arrow-down" />}
                    right={() => <Switch value={notificationSettings.systemUpdates} onValueChange={(v) => setNotificationSetting('systemUpdates', v)} />}
                />
            </List.Section>
        </ScrollView>
    );
};

// --- Main App Component ---
const AppContent = () => {
    const [index, setIndex] = useState(0);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [routes] = useState([
        { key: 'dashboard', title: 'Dashboard', focusedIcon: 'view-dashboard', unfocusedIcon: 'view-dashboard-outline' },
        { key: 'patientList', title: 'Patients', focusedIcon: 'account-group', unfocusedIcon: 'account-group-outline' },
        { key: 'doctorProfile', title: 'Staff', focusedIcon: 'stethoscope', unfocusedIcon: 'stethoscope' },
        { key: 'settings', title: 'Settings', focusedIcon: 'cog', unfocusedIcon: 'cog-outline' },
    ]);
    const theme = useTheme();

    const handleNavigate = (screenKey: string, data: any = null) => {
        const routeIndex = routes.findIndex(r => r.key === screenKey);
        if (routeIndex !== -1) {
            if (screenKey === 'doctorProfile') {
                setSelectedDoctor(data || initialData.doctors[0]);
            }
            setIndex(routeIndex);
        }
    };

    const renderScene = () => {
        switch (routes[index].key) {
            case 'dashboard':
                return <DashboardScreen onNavigate={handleNavigate} />;
            case 'patientList':
                return <PatientListScreen />;
            case 'doctorProfile':
                return <DoctorProfileScreen doctor={selectedDoctor} />;
            case 'settings':
                return <SettingsScreen />;
            default:
                return null;
        }
    };

    const getHeaderTitle = () => {
        switch (routes[index].key) {
            case 'patientList': return 'Patient Records';
            case 'doctorProfile': return 'Doctor Profile';
            case 'settings': return 'Settings';
            default: return 'FNLGHTC H.A.I';
        }
    };

    const isSubScreen = routes[index].key !== 'dashboard';

    return (
        <View style={{ flex: 1 }}>
            <Appbar.Header>
                {isSubScreen && <Appbar.BackAction onPress={() => setIndex(0)} />}
                <Appbar.Content title={getHeaderTitle()} />
                <Appbar.Action icon="account-circle-outline" onPress={() => {}} />
            </Appbar.Header>
            <View style={[styles.topTabBar, { backgroundColor: theme.colors.surface }]}>
                {routes.map((route, i) => {
                    const isActive = index === i;
                    const color = isActive ? theme.colors.primary : theme.colors.onSurfaceVariant;
                    return (
                        <TouchableOpacity key={route.key} style={styles.topTab} onPress={() => setIndex(i)}>
                            <Icon name={isActive ? route.focusedIcon : route.unfocusedIcon} size={24} color={color} />
                            <Text style={[styles.topTabLabel, { color }]}>{route.title}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
            <View style={{ flex: 1 }}>
                {renderScene()}
            </View>
        </View>
    );
};

const App = () => {
    const [isDarkTheme, setIsDarkTheme] = useState(false);
    const [notificationSettings, setNotificationSettings] = useState({
        newAdmissions: true,
        criticalAlerts: true,
        systemUpdates: false,
    });

    const toggleTheme = useCallback(() => {
        setIsDarkTheme(dark => !dark);
    }, []);

    const setNotificationSetting = useCallback((key: string, value: boolean) => {
        setNotificationSettings(settings => ({ ...settings, [key]: value }));
    }, []);

    const theme = isDarkTheme ? MD3DarkTheme : MD3LightTheme;

    const settingsValue = useMemo(() => ({
        isDarkTheme,
        toggleTheme,
        notificationSettings,
        setNotificationSetting,
    }), [isDarkTheme, toggleTheme, notificationSettings, setNotificationSetting]);

    return (
        <AppSettingsContext.Provider value={settingsValue}>
            <PaperProvider theme={theme}>
                <AppContent />
            </PaperProvider>
        </AppSettingsContext.Provider>
    );
};

// --- Styles ---
const styles = StyleSheet.create({
    container: { padding: 16, flexGrow: 1 },
    sectionTitle: { marginBottom: 12, fontWeight: 'bold' },
    cardGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    cardContainer: { width: '48%', marginBottom: 16 },
    summaryCard: { elevation: 4 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
    cardTitle: { flex: 1 },
    cardValue: { fontWeight: 'bold' },
    listItemCard: { marginBottom: 8, elevation: 2 },
    statusBadge: { fontSize: 12, fontWeight: '500', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, overflow: 'hidden', alignSelf: 'center' },
    fullWidthButton: { marginTop: 16 },
    searchContainer: { flexDirection: 'row', alignItems: 'center', padding: 16 },
    refreshButton: { marginLeft: 8, padding: 8 },
    patientCard: { marginVertical: 6, elevation: 3, borderLeftWidth: 4 },
    emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
    profileCard: { elevation: 4 },
    profileHeader: { alignItems: 'center', borderBottomWidth: 1, paddingBottom: 16, marginBottom: 16 },
    profileAvatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 12, borderWidth: 4 },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, marginVertical: 4 },
    metricContainer: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 16, marginTop: 16, borderTopWidth: 1 },
    metricBox: { flex: 1, alignItems: 'center', padding: 12, borderRadius: 8, marginHorizontal: 4 },
    topTabBar: {
        flexDirection: 'row',
        elevation: 4,
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { height: 2, width: 0 },
    },
    topTab: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
    },
    topTabLabel: {
        fontSize: 12,
        marginTop: 4,
    },
});

export default App;
