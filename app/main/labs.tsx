
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Card, IconButton, Text, useTheme } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { AnimatedView } from "./_components";

const labResults = [
    {
        id: 1,
        testName: "Complete Blood Count (CBC)",
        date: "Oct 20, 2024",
        status: "Completed",
        hospital: "City General Hospital",
        details: [
            { name: "Hemoglobin", value: 14.5, range: "13.5 - 17.5", unit: "g/dL", status: "Normal" },
            { name: "WBC", value: 6.5, range: "4.5 - 11.0", unit: "x10^3/uL", status: "Normal" },
            { name: "Platelets", value: 140, range: "150 - 450", unit: "x10^3/uL", status: "Low" }
        ]
    },
    {
        id: 2,
        testName: "Lipid Profile",
        date: "Sep 15, 2024",
        status: "Completed",
        hospital: "City General Hospital",
        details: [
            { name: "Total Cholesterol", value: 190, range: "< 200", unit: "mg/dL", status: "Normal" },
            { name: "LDL", value: 110, range: "< 100", unit: "mg/dL", status: "High" },
            { name: "HDL", value: 45, range: "> 40", unit: "mg/dL", status: "Normal" }
        ]
    },
    {
        id: 3,
        testName: "Urinalysis",
        date: "Oct 24, 2024",
        status: "Processing",
        hospital: "City General Hospital",
        details: []
    }
];

export default function LabsScreen() {
    const theme = useTheme();
    const router = useRouter();
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const toggleExpand = (id: number) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Normal": return theme.colors.primary;
            case "High": return theme.colors.error;
            case "Low": return "#f59e0b";
            default: return theme.colors.onSurfaceVariant;
        }
    };

    const getResultIcon = (status: string) => {
        switch (status) {
            case "Normal": return "check-circle";
            case "High": return "arrow-up-circle";
            case "Low": return "arrow-down-circle";
            default: return "help-circle";
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <LinearGradient
                colors={[theme.colors.secondary, "#0f766e"]}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
                    <Text variant="headlineMedium" style={{ color: "#fff", fontWeight: "bold" }}>Lab Results</Text>
                    <IconButton icon="share-variant" iconColor="#fff" />
                </View>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>
                {labResults.map((result, index) => (
                    <AnimatedView key={result.id} delay={index * 100}>
                        <Card style={styles.resultCard} onPress={() => toggleExpand(result.id)}>
                            <Card.Content>
                                <View style={styles.cardHeader}>
                                    <View style={styles.headerLeft}>
                                        <Icon name="flask" size={32} color={result.status === "Processing" ? "#f59e0b" : theme.colors.secondary} />
                                        <View style={{ marginLeft: 12 }}>
                                            <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{result.testName}</Text>
                                            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>{result.date} • {result.hospital}</Text>
                                        </View>
                                    </View>
                                    <View style={{ alignItems: 'flex-end' }}>
                                        <Text style={[
                                            styles.statusBadge,
                                            {
                                                backgroundColor: result.status === "Processing" ? "#fffbeb" : "#eff6ff",
                                                color: result.status === "Processing" ? "#f59e0b" : "#3b82f6"
                                            }
                                        ]}>
                                            {result.status}
                                        </Text>
                                    </View>
                                </View>

                                {expandedId === result.id && result.status === "Completed" && (
                                    <View style={styles.detailsContainer}>
                                        <View style={styles.divider} />
                                        {result.details.map((detail, idx) => (
                                            <View key={idx} style={styles.detailRow}>
                                                <View style={{ flex: 1 }}>
                                                    <Text variant="bodyMedium" style={{ fontWeight: '600' }}>{detail.name}</Text>
                                                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Ref: {detail.range} {detail.unit}</Text>
                                                </View>
                                                <View style={{ alignItems: 'flex-end' }}>
                                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: getStatusColor(detail.status), marginRight: 4 }}>
                                                            {detail.value}
                                                        </Text>
                                                        <Icon name={getResultIcon(detail.status)} size={16} color={getStatusColor(detail.status)} />
                                                    </View>
                                                    <Text variant="bodySmall" style={{ color: getStatusColor(detail.status) }}>{detail.status}</Text>
                                                </View>
                                            </View>
                                        ))}
                                        <Button mode="outlined" icon="download" style={{ marginTop: 16 }}>
                                            Download PDF
                                        </Button>
                                    </View>
                                )}
                            </Card.Content>
                        </Card>
                    </AnimatedView>
                ))}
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
    content: {
        padding: 16,
    },
    resultCard: {
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    statusBadge: {
        fontSize: 10,
        fontWeight: 'bold',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        overflow: 'hidden',
    },
    detailsContainer: {
        marginTop: 12,
    },
    divider: {
        height: 1,
        backgroundColor: '#e2e8f0',
        marginVertical: 12,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
});
