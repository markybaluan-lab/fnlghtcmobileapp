import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, View, TouchableOpacity } from "react-native";
import { Button, Card, IconButton, Modal, Portal, Text, useTheme } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";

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

    return (
        <View style={{ flex: 1, backgroundColor: '#000' }}>
            <LinearGradient colors={["#0D9488", "#0F172A"]} style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Icon name="arrow-left" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Lab Results</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>
                {labResults.map((r) => (
                    <Card key={r.id} style={styles.card}>
                        <Card.Content>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={{ fontWeight: 'bold' }}>{r.testName}</Text>
                                <Text style={{ color: theme.colors.primary }}>{r.status}</Text>
                            </View>
                            <Text style={{ color: '#94a3b8', fontSize: 12, marginTop: 5 }}>{r.date} • {r.hospital}</Text>
                            <Button mode="contained" icon="eye" style={{ marginTop: 15, borderRadius: 12 }}>VIEW RESULT</Button>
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
    card: { marginBottom: 15, borderRadius: 12 },
});
