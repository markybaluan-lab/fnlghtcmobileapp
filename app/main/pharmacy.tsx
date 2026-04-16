import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { ActivityIndicator, Card, IconButton, Searchbar, Text, useTheme } from "react-native-paper";
import { BlurView } from "expo-blur";
import { COLORS, MainBackground, AnimatedView } from "./_components";
import { PHARMACY_ENDPOINTS } from "./_config";
import Animated, { FadeInDown } from "react-native-reanimated";

const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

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

    const filteredInventory = inventory.filter(item => {
        const nameToSearch = `${item.genericName || ""} ${item.brandName || ""} ${item.name || ""}`.toLowerCase();
        return nameToSearch.includes(searchQuery.toLowerCase());
    });

    const renderItem = ({ item, index }: { item: any; index: number }) => {
        const itemPrice = typeof item.price === 'number' ? item.price : parseFloat(item.price || 0);
        const itemName = item.brandName ? `${item.brandName} (${item.genericName})` : item.genericName || item.name || "Unknown Medicine";
        const itemStock = item.inventory?.quantityInStock ?? item.stock ?? 0;
        const itemDosage = item.unit || item.dosage || "N/A";

        return (
            <AnimatedView delay={index * 100}>
                <View style={styles.itemCard}>
                    <BlurView intensity={30} tint="light" style={styles.cardBlur}>
                        <View style={styles.cardContent}>
                            <View style={styles.itemIconBox}>
                                <Icon name="pill" size={32} color="#2DD4BF" />
                            </View>
                            <View style={{ flex: 1, marginLeft: 16 }}>
                                <Text style={styles.itemName}>{itemName}</Text>
                                <Text style={styles.itemCategory}>{item.category || "General"} • {itemDosage}</Text>
                                <View style={styles.priceContainer}>
                                    <Text style={styles.priceText}>₱{itemPrice.toFixed(2)}</Text>
                                    <View style={[styles.stockBadge, { backgroundColor: itemStock > 10 ? 'rgba(52, 211, 153, 0.2)' : 'rgba(239, 68, 68, 0.2)' }]}>
                                        <Text style={{ color: itemStock > 10 ? '#34D399' : '#EF4444', fontSize: 10, fontWeight: '900' }}>
                                            {itemStock > 0 ? `${itemStock} in stock` : "Out of Stock"}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                            <IconButton icon="plus-circle" iconColor="#2DD4BF" size={30} onPress={() => { }} />
                        </View>
                    </BlurView>
                </View>
            </AnimatedView>
        );
    };

    return (
        <MainBackground>
            <View style={styles.container}>
                <Animated.View entering={FadeInDown.duration(600)} style={styles.headerContainer}>
                    <BlurView intensity={40} tint="light" style={styles.headerGlass}>
                        <View style={styles.headerContent}>
                            <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.canGoBack() ? router.back() : router.replace('/main')} />
                            <Text style={styles.headerTitle}>Pharmacy</Text>
                            <IconButton icon="cart-outline" iconColor="#fff" onPress={() => {}} />
                        </View>
                        <Searchbar
                            placeholder="Search medications..."
                            placeholderTextColor="rgba(255,255,255,0.6)"
                            onChangeText={setSearchQuery}
                            value={searchQuery}
                            style={styles.searchBar}
                            iconColor="#2DD4BF"
                            inputStyle={{ fontSize: 14, color: '#FFF' }}
                        />
                    </BlurView>
                </Animated.View>

                <View style={styles.main}>
                    <AnimatedView delay={200}>
                        <Text style={styles.sectionTitle}>FREQUENTLY PRESCRIBED</Text>
                    </AnimatedView>
                    
                    {loading ? (
                        <ActivityIndicator style={{ marginTop: 40 }} color="#2DD4BF" />
                    ) : (
                        <FlatList
                            data={filteredInventory}
                            renderItem={renderItem}
                            keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 100 }}
                            ListEmptyComponent={<Text style={styles.emptyText}>No medications found.</Text>}
                        />
                    )}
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
        paddingHorizontal: 16, 
        paddingTop: 50, 
        paddingBottom: 25,
        borderBottomLeftRadius: 35, 
        borderBottomRightRadius: 35,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderBottomWidth: 1,
        borderBottomColor: GLASS_BORDER,
        borderLeftWidth: 1,
        borderLeftColor: GLASS_BORDER,
        borderRightWidth: 1,
        borderRightColor: GLASS_BORDER,
        overflow: 'hidden',
    },
    headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 },
    headerTitle: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 1 },
    searchBar: { 
        borderRadius: 20, 
        backgroundColor: 'rgba(0,0,0,0.15)', 
        borderWidth: 1, 
        borderColor: GLASS_BORDER,
        elevation: 0,
    },
    main: { flex: 1, padding: 20 },
    sectionTitle: { fontSize: 12, fontWeight: '900', color: '#FFF', letterSpacing: 2, marginBottom: 15 },
    itemCard: { marginBottom: 15, borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: GLASS_BORDER },
    cardBlur: { },
    cardContent: { flexDirection: 'row', alignItems: 'center', padding: 20 },
    itemIconBox: { width: 64, height: 64, borderRadius: 20, backgroundColor: 'rgba(45, 212, 191, 0.15)', justifyContent: 'center', alignItems: 'center' },
    itemName: { fontSize: 16, fontWeight: '900', color: '#FFF' },
    itemCategory: { fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2, fontWeight: '600' },
    priceContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
    priceText: { fontSize: 16, fontWeight: '900', color: '#FFF', marginRight: 12 },
    stockBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
    emptyText: { textAlign: 'center', marginTop: 40, color: 'rgba(255,255,255,0.6)', fontWeight: '600' },
});
