import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View, FlatList, Image } from "react-native";
import { ActivityIndicator, Avatar, Button, Card, Divider, IconButton, Searchbar, Text, useTheme } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { COLORS } from "./_components";
import { PHARMACY_ENDPOINTS } from "./_config";

export default function PharmacyScreen() {
    const theme = useTheme();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [inventory, setInventory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchInventory = async () => {
        try {
            const response = await axios.get(PHARMACY_ENDPOINTS.getMedicines);
            if (response.data.success) {
                setInventory(response.data.data);
            }
        } catch (error) {
            console.error("Pharmacy Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInventory();
    }, []);

    const filteredInventory = inventory.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderItem = ({ item }: { item: any }) => (
        <Card style={styles.itemCard}>
            <Card.Content style={styles.cardContent}>
                <View style={styles.itemIconBox}>
                    <Icon name="pill" size={32} color={COLORS.primary} />
                </View>
                <View style={{ flex: 1, marginLeft: 16 }}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemCategory}>{item.category} • {item.dosage}</Text>
                    <View style={styles.priceContainer}>
                        <Text style={styles.priceText}>₱{item.price.toFixed(2)}</Text>
                        <View style={[styles.stockBadge, { backgroundColor: item.stock > 10 ? '#dcfce7' : '#fee2e2' }]}>
                             <Text style={{ color: item.stock > 10 ? '#166534' : '#991B1B', fontSize: 10, fontWeight: 'bold' }}>
                                 {item.stock > 0 ? `${item.stock} in stock` : "Out of Stock"}
                             </Text>
                        </View>
                    </View>
                </View>
                <IconButton icon="plus-circle" iconColor={COLORS.primary} size={30} onPress={() => {}} />
            </Card.Content>
        </Card>
    );

    return (
        <View style={styles.container}>
            <LinearGradient colors={["#0D9488", "#0F172A"]} style={styles.header}>
                <View style={styles.headerContent}>
                    <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
                    <Text style={styles.headerTitle}>Pharmacy</Text>
                    <IconButton icon="cart-outline" iconColor="#fff" />
                </View>
                <Searchbar
                    placeholder="Search medications..."
                    onChangeText={setSearchQuery}
                    value={searchQuery}
                    style={styles.searchBar}
                    iconColor={COLORS.primary}
                    inputStyle={{ fontSize: 14 }}
                />
            </LinearGradient>

            <View style={styles.main}>
                <Text style={styles.sectionTitle}>FREQUENTLY PRESCRIBED</Text>
                {loading ? (
                    <ActivityIndicator style={{ marginTop: 40 }} color={COLORS.primary} />
                ) : (
                    <FlatList
                        data={filteredInventory}
                        renderItem={renderItem}
                        keyExtractor={item => item.id.toString()}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 100 }}
                        ListEmptyComponent={<Text style={styles.emptyText}>No medications found.</Text>}
                    />
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: { height: 180, paddingHorizontal: 16, paddingTop: 40, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
    headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
    headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
    searchBar: { borderRadius: 16, backgroundColor: '#fff', elevation: 4 },
    main: { flex: 1, padding: 20 },
    sectionTitle: { fontSize: 11, fontWeight: 'bold', color: COLORS.primary, letterSpacing: 2, marginBottom: 16 },
    itemCard: { marginBottom: 12, borderRadius: 20, backgroundColor: '#fff', elevation: 2 },
    cardContent: { flexDirection: 'row', alignItems: 'center' },
    itemIconBox: { width: 64, height: 64, borderRadius: 20, backgroundColor: COLORS.primary + '10', justifyContent: 'center', alignItems: 'center' },
    itemName: { fontSize: 16, fontWeight: 'bold', color: COLORS.secondary },
    itemCategory: { fontSize: 12, color: COLORS.slate, marginTop: 2 },
    priceContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
    priceText: { fontSize: 16, fontWeight: 'bold', color: COLORS.primary, marginRight: 12 },
    stockBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
    emptyText: { textAlign: 'center', marginTop: 40, color: COLORS.slate },
});
