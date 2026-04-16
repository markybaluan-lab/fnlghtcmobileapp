import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useContext } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View, Image } from "react-native";
import { Avatar, Button, Card, Divider, List, Text, useTheme } from "react-native-paper";
import { BlurView } from "expo-blur";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { AppSettingsContext } from "./_context";
import { COLORS, MainBackground, AnimatedView } from "./_components";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

export default function ProfileScreen() {
    const theme = useTheme();
    const router = useRouter();
    const { userName, userRole, setUserId, setUserRole, setUserName } = useContext(AppSettingsContext);

    const handleLogout = () => {
        setUserId("");
        setUserRole("" as any);
        setUserName("");
        router.replace('/auth/login');
    };

    return (
        <MainBackground>
            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <Animated.View entering={FadeInDown.duration(600)} style={styles.headerContainer}>
                    <BlurView intensity={40} tint="light" style={styles.headerGlass}>
                        <View style={styles.headerContent}>
                            <View style={styles.avatarWrapper}>
                                <Avatar.Text 
                                    size={90} 
                                    label={userName ? userName.substring(0, 2).toUpperCase() : "U"} 
                                    style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                                    color="#fff"
                                />
                            </View>
                            <Text style={styles.userName}>{userName || "User Profile"}</Text>
                            <Text style={styles.userRole}>{userRole || "Patient"} Account</Text>
                            <TouchableOpacity style={styles.editBtn}>
                                <Text style={styles.editBtnText}>EDIT PROFILE</Text>
                            </TouchableOpacity>
                        </View>
                    </BlurView>
                </Animated.View>

                <View style={styles.main}>
                    <AnimatedView delay={200}>
                        <Text style={styles.sectionTitle}>ACCOUNT SETTINGS</Text>
                        <View style={styles.listCard}>
                            <BlurView intensity={30} tint="light" style={styles.listBlur}>
                                <List.Item
                                    title="Personal Information"
                                    titleStyle={styles.listItemTitle}
                                    left={props => <List.Icon {...props} icon="account-details-outline" color="#2DD4BF" />}
                                    right={props => <List.Icon {...props} icon="chevron-right" color="rgba(255,255,255,0.6)" />}
                                />
                                <Divider style={styles.divider} />
                                <List.Item
                                    title="Medical Records Security"
                                    titleStyle={styles.listItemTitle}
                                    left={props => <List.Icon {...props} icon="shield-lock-outline" color="#2DD4BF" />}
                                    right={props => <List.Icon {...props} icon="chevron-right" color="rgba(255,255,255,0.6)" />}
                                />
                                <Divider style={styles.divider} />
                                <List.Item
                                    title="Notification Settings"
                                    titleStyle={styles.listItemTitle}
                                    left={props => <List.Icon {...props} icon="bell-outline" color="#2DD4BF" />}
                                    right={props => <List.Icon {...props} icon="chevron-right" color="rgba(255,255,255,0.6)" />}
                                />
                            </BlurView>
                        </View>
                    </AnimatedView>

                    <AnimatedView delay={400} style={{ marginTop: 25 }}>
                        <Text style={styles.sectionTitle}>HOSPITAL SYSTEM</Text>
                        <View style={styles.listCard}>
                            <BlurView intensity={30} tint="light" style={styles.listBlur}>
                                <List.Item
                                    title="Help & Support"
                                    titleStyle={styles.listItemTitle}
                                    left={props => <List.Icon {...props} icon="help-circle-outline" color="#A78BFA" />}
                                    right={props => <List.Icon {...props} icon="chevron-right" color="rgba(255,255,255,0.6)" />}
                                />
                                <Divider style={styles.divider} />
                                <List.Item
                                    title="Terms of Service"
                                    titleStyle={styles.listItemTitle}
                                    left={props => <List.Icon {...props} icon="file-document-outline" color="#A78BFA" />}
                                    right={props => <List.Icon {...props} icon="chevron-right" color="rgba(255,255,255,0.6)" />}
                                />
                            </BlurView>
                        </View>
                    </AnimatedView>

                    <AnimatedView delay={600} style={{ marginTop: 40 }}>
                        <Button 
                            mode="contained" 
                            onPress={handleLogout} 
                            style={styles.logoutBtn}
                            buttonColor="#EF4444"
                            contentStyle={{ height: 56 }}
                            labelStyle={{ fontWeight: '900', fontSize: 14, letterSpacing: 1 }}
                        >
                            LOGOUT FROM SYSTEM
                        </Button>
                    </AnimatedView>
                    
                    <AnimatedView delay={800}>
                        <Text style={styles.footer}>FNLGHTC HIS v2.1.0 • Stable Build</Text>
                    </AnimatedView>
                </View>
            </ScrollView>
        </MainBackground>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: 'transparent', paddingBottom: 100 },
    headerContainer: {
        marginBottom: 10,
    },
    headerGlass: {
        paddingTop: 60,
        paddingBottom: 40,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderBottomWidth: 1,
        borderBottomColor: GLASS_BORDER,
        borderLeftWidth: 1,
        borderLeftColor: GLASS_BORDER,
        borderRightWidth: 1,
        borderRightColor: GLASS_BORDER,
        overflow: 'hidden',
    },
    headerContent: { alignItems: 'center' },
    avatarWrapper: {
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
        borderRadius: 50,
        padding: 4,
    },
    userName: { color: '#fff', fontSize: 24, fontWeight: '900', marginTop: 20 },
    userRole: { color: '#2DD4BF', fontSize: 12, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase', marginTop: 6 },
    editBtn: { 
        marginTop: 25, 
        paddingHorizontal: 20, 
        paddingVertical: 10, 
        borderRadius: 20, 
        backgroundColor: 'rgba(45, 212, 191, 0.15)', 
        borderWidth: 1, 
        borderColor: 'rgba(45, 212, 191, 0.3)' 
    },
    editBtnText: { color: '#2DD4BF', fontSize: 11, fontWeight: '900', letterSpacing: 1 },
    
    main: { padding: 25 },
    sectionTitle: { fontSize: 12, fontWeight: '900', color: '#FFF', letterSpacing: 2, marginBottom: 15 },
    listCard: { borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: GLASS_BORDER },
    listBlur: { },
    listItemTitle: { color: '#FFF', fontWeight: '700', fontSize: 15 },
    divider: { backgroundColor: 'rgba(255,255,255,0.1)' },
    logoutBtn: { borderRadius: 20, elevation: 4 },
    footer: { textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: 10, marginTop: 40, letterSpacing: 1, fontWeight: 'bold' },
});
