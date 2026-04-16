
import { createContext } from "react";

// --- Types ---
export type UserRole = "Doctor" | "Nurse" | "Patient" | "Admin";

// --- Dynamic Date Helpers ---
export const getDynamicDate = (daysAgo = 0) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString().split('T')[0];
};

// --- Context ---
export const AppSettingsContext = createContext({
    isDarkTheme: false,
    toggleTheme: () => { },
    notificationSettings: {
        newAdmissions: true,
        criticalAlerts: true,
        systemUpdates: false,
    },
    setNotificationSetting: (_key: string, _value: boolean) => { },
    userRole: "Patient" as UserRole,
    setUserRole: (_role: UserRole) => { },
    userName: "User",
    setUserName: (_name: string) => { },
    userId: "" as string,
    setUserId: (_id: string) => { },
});

// --- Data Simulation ---
export const initialData = {
    patients: [
        {
            id: 101,
            name: "Sven Kanor",
            age: 45,
            status: "Admitted",
            dept: "Cardiology",
            room: "302A",
            lastVisit: getDynamicDate(0), // Today
            condition: "Stable angina, post-procedure monitoring.",
        },
        {
            id: 102,
            name: "Mit Su Bit Chi",
            age: 72,
            status: "Critical",
            dept: "ICU",
            room: "ICU-4",
            lastVisit: getDynamicDate(0), // Today
            condition: "Post-operative infection, requires immediate attention.",
        },
        {
            id: 103,
            name: "Maya Pay",
            age: 28,
            status: "Discharged",
            dept: "Maternity",
            room: "501B",
            lastVisit: getDynamicDate(1), // Yesterday
            condition: "Newborn check-up and mother care instructions.",
        },
        {
            id: 104,
            name: "Cash Lee",
            age: 60,
            status: "Admitted",
            dept: "Oncology",
            room: "410C",
            lastVisit: getDynamicDate(1), // Yesterday
            condition: "Chemotherapy cycle 3, stable.",
        },
    ],
    doctors: [
        {
            id: 201,
            name: "Dr. Jen Rose",
            specialization: "Family Medicine",
            phone: "+63921-6968-130",
            email: "fammed@fnlghtc.doh.gov.ph",
            status: "Available",
            appointmentCount: 8,
            rating: 4.8,
        },
        {
            id: 202,
            name: "Dr. Thomas Sauce",
            specialization: "Pediatrics",
            phone: "+93918-1955-144",
            email: "thomas@fnlghtc.doh.gov.ph",
            status: "Busy",
            appointmentCount: 12,
            rating: 4.5,
        },
    ],
    appointments: 42,
    metrics: {
        admitted: 169,
        critical: 18,
        doctorsOnShift: 50,
    },
    // --- New Role Data ---
    roleData: {
        doctor: {
            chartData: {
                labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                datasets: [{ data: [20, 45, 28, 80, 99, 43, 50] }]
            },
            quickActions: [
                { icon: "prescription", label: "Prescribe" },
                { icon: "test-tube", label: "Lab Orders" },
                { icon: "calendar-clock", label: "Rounds" },
                { icon: "video", label: "Tele-Health" },
            ],
            notifications: [
                { title: "Critical Lab Result", message: "Patient Mit Su Bit Chi (ICU-4)", time: "10m ago", type: "alert" as const },
                { title: "New Appointment", message: "Follow-up with Sven Kanor", time: "1h ago", type: "info" as const },
            ]
        },
        nurse: {
            chartData: {
                labels: ["8am", "12pm", "4pm", "8pm", "12am"],
                datasets: [{ data: [98, 99, 97, 98, 97] }] // Vitals avg
            },
            quickActions: [
                { icon: "thermometer", label: "Vitals" },
                { icon: "pill", label: "Meds" },
                { icon: "bed-empty", label: "Admit" },
                { icon: "note-text", label: "Notes" },
            ],
            notifications: [
                { title: "Bed 302A Call", message: "Patient requesting assistance", time: "2m ago", type: "alert" as const },
                { title: "Meds Due", message: "Room 501B - Antibiotics", time: "15m ago", type: "info" as const },
            ]
        },
        patient: {
            chartData: null,
            quickActions: [
                { icon: "calendar-plus", label: "Book Appt", route: "/main/appointments" },
                { icon: "file-document", label: "Records", route: "/main/records" },
                { icon: "flask", label: "Lab Results", route: "/main/labs" },
                { icon: "account-arrow-right", label: "Referrals", route: "/main/referrals" },
            ],
            notifications: [
                { title: "Appointment Reminder", message: "Tomorrow at 10:00 AM", time: "2h ago", type: "info" as const },
                { title: "Lab Results Ready", message: "Blood work from Oct 14", time: "1d ago", type: "info" as const },
            ]
        },
        admin: {
            chartData: [
                { name: "Occupied", population: 169, color: "#0f172a", legendFontColor: "#7F7F7F", legendFontSize: 11 },
                { name: "Available", population: 31, color: "#94a3b8", legendFontColor: "#7F7F7F", legendFontSize: 11 },
                { name: "Maintenance", population: 10, color: "#ef4444", legendFontColor: "#7F7F7F", legendFontSize: 11 },
            ],
            quickActions: [
                { icon: "account-plus", label: "Add Staff" },
                { icon: "finance", label: "Reports" },
                { icon: "alert", label: "Emergencies" },
                { icon: "cogs", label: "Settings" },
            ],
            notifications: [
                { title: "System Capacity", message: "ICU at 90% capacity", time: "5m ago", type: "alert" as const },
                { title: "New Staff", message: "Dr. New Guy joined Cardiology", time: "1d ago", type: "info" as const },
            ]
        }
    }
};

export default function Dummy() { return null; }