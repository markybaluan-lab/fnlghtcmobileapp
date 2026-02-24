
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Card, Chip, IconButton, Searchbar, Text, useTheme } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { AnimatedView } from "./_components";

const records = [
    { id: 1, type: "Consultation", title: "General Checkup", date: "Oct 14, 2024", doctor: "Dr. Jen Rose", notes: "Patient reported mild headache and fatigue. BP normal." },
    { id: 2, type: "Prescription", title: "Amoxicillin 500mg", date: "Oct 14, 2024", doctor: "Dr. Jen Rose", notes: "Take 3 times a day for 7 days." },
    { id: 3, type: "Lab Result", title: "Complete Blood Count", date: "Sep 20, 2024", doctor: "pathology Lab", notes: "All values within normal range." },
    { id: 4, type: "Procedure", title: "X-Ray Chest PA View", date: "Aug 05, 2024", doctor: "Dr. Thomas Sauce", notes: "No abnormalities detected." },
];

const filters = ["All", "Consultation", "Prescription", "Lab Result", "Procedure"];

export default function RecordsScreen() {
    const theme = useTheme();
    const router = useRouter();
    const [selectedFilter, setSelectedFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredRecords = records.filter(record =>
        (selectedFilter === "All" || record.type === selectedFilter) &&
        (record.title.toLowerCase().includes(searchQuery.toLowerCase()) || record.doctor.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const getIconForType = (type: string) => {
        switch (type) {
            case "Consultation": return "doctor";
            case "Prescription": return "pill";
            case "Lab Result": return "flask";
            case "Procedure": return "radiology-box";
            default: return "file-document";
        }
    };

    const getColorForType = (type: string) => {
        switch (type) {
            case "Consultation": return "#3b82f6";
            case "Prescription": return "#ef4444";
            case "Lab Result": return "#10b981";
            case "Procedure": return "#f59e0b";
            default: return "#64748b";
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <LinearGradient
                colors={[theme.colors.secondary, theme.colors.secondaryContainer]}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
                    <Text variant="headlineMedium" style={{ color: "#fff", fontWeight: "bold" }}>Medical Records</Text>
                    <IconButton icon="download" iconColor="#fff" />
                </View>
            </LinearGradient>

            <View style={styles.filterContainer}>
                <Searchbar
                    placeholder="Search records..."
                    onChangeText={setSearchQuery}
                    value={searchQuery}
                    style={styles.searchBar}
                    inputStyle={{ minHeight: 0 }}
                />
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipContainer}>
                    {filters.map((filter) => (
                        <Chip
                            key={filter}
                            selected={selectedFilter === filter}
                            onPress={() => setSelectedFilter(filter)}
                            style={styles.chip}
                            showSelectedOverlay
                        >
                            {filter}
                        </Chip>
                    ))}
                </ScrollView>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {filteredRecords.map((record, index) => (
                    <AnimatedView key={record.id} delay={index * 100}>
                        <Card style={styles.recordCard}>
                            <Card.Content style={styles.cardContent}>
                                <View style={[styles.iconContainer, { backgroundColor: getColorForType(record.type) + '20' }]}>
                                    <Icon name={getIconForType(record.type)} size={24} color={getColorForType(record.type)} />
                                </View>
                                <View style={{ flex: 1, marginLeft: 16 }}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: theme.colors.onSurface }}>{record.title}</Text>
                                        <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>{record.date}</Text>
                                    </View>
                                    <Text variant="bodySmall" style={{ color: theme.colors.primary, marginBottom: 4 }}>{record.doctor}</Text>
                                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }} numberOfLines={2}>{record.notes}</Text>
                                </View>
                                <IconButton icon="chevron-right" size={20} />
                            </Card.Content>
                        </Card>
                    </AnimatedView>
                ))}
                {filteredRecords.length === 0 && (
                    <View style={{ alignItems: 'center', marginTop: 40 }}>
                        <Icon name="file-hidden" size={48} color={theme.colors.onSurfaceVariant} />
                        <Text style={{ marginTop: 16, color: theme.colors.onSurfaceVariant }}>No records found</Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingTop: 50,
        paddingBottom: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    filterContainer: {
        padding: 16,
        paddingBottom: 8,
    },
    searchBar: {
        marginBottom: 12,
        backgroundColor: '#fff',
        elevation: 2,
        borderRadius: 12,
        height: 46,
    },
    chipContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: 8,
    },
    chip: {
        marginRight: 8,
    },
    content: {
        padding: 16,
        paddingTop: 0,
    },
    recordCard: {
        marginBottom: 12,
        backgroundColor: '#fff',
        borderRadius: 16,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
