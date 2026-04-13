import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useContext } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View, Image } from "react-native";
import { Avatar, Button, Card, Divider, List, Text, useTheme } from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { AppSettingsContext } from "./_context";
import { COLORS } from "./_components";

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
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
            <LinearGradient colors={["#0D9488", "#0F172A"]} style={styles.header}>
                <View style={styles.headerContent}>
                    <Avatar.Text 
                      size={80} 
                      label={userName ? userName.substring(0, 2).toUpperCase() : "U"} 
                      style={{ backgroundColor: COLORS.primary }}
                      color="#fff"
                    />
                    <Text style={styles.userName}>{userName || "User Profile"}</Text>
                    <Text style={styles.userRole}>{userRole || "Patient"}</Text>
                    <TouchableOpacity style={styles.editBtn}>
                        <Text style={styles.editBtnText}>EDIT PROFILE</Text>
                    </TouchableOpacity>
                </View>
            </LinearGradient>

            <View style={styles.main}>
                <Text style={styles.sectionTitle}>ACCOUNT SETTINGS</Text>
                <Card style={styles.listCard}>
                    <List.Item
                        title="Personal Information"
                        left={props => <List.Icon {...props} icon="account-details-outline" color={COLORS.primary} />}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />
                    <Divider style={styles.divider} />
                    <List.Item
                        title="Medical Records Security"
                        left={props => <List.Icon {...props} icon="shield-lock-outline" color={COLORS.primary} />}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />
                    <Divider style={styles.divider} />
                    <List.Item
                        title="Notification Settings"
                        left={props => <List.Icon {...props} icon="bell-outline" color={COLORS.primary} />}
                        right={props => <List.Icon {...props} icon="chevron-right" />}
                    />
                </Card>

                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>HOSPITAL SYSTEM</Text>
                <Card style={styles.listCard}>
                    <List.Item
                        title="Help & Support"
                        left={props => <List.Icon {...props} icon="help-circle-outline" color={COLORS.primary} />}
                    />
                    <Divider style={styles.divider} />
                    <List.Item
                        title="Terms of Service"
                        left={props => <List.Icon {...props} icon="file-document-outline" color={COLORS.primary} />}
                    />
                </Card>

                <Button 
                   mode="contained" 
                   onPress={handleLogout} 
                   style={styles.logoutBtn}
                   buttonColor={COLORS.error}
                   contentStyle={{ height: 50 }}
                >
                    LOGOUT FROM SYSTEM
                </Button>
                
                <Text style={styles.footer}>FNLGHTC HIS v2.1.0 • Stable Build</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: COLORS.background },
    header: { height: 280, justifyContent: 'center', alignItems: 'center', borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
    headerContent: { alignItems: 'center' },
    userName: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: 16 },
    userRole: { color: 'rgba(255,255,255,0.6)', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 },
    editBtn: { marginTop: 20, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
    editBtnText: { color: '#fff', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
    
    main: { padding: 20 },
    sectionTitle: { fontSize: 11, fontWeight: 'bold', color: COLORS.primary, letterSpacing: 2, marginBottom: 16 },
    listCard: { borderRadius: 20, backgroundColor: '#fff', elevation: 2, overflow: 'hidden' },
    divider: { backgroundColor: '#f1f5f9' },
    logoutBtn: { marginTop: 32, borderRadius: 16 },
    footer: { textAlign: 'center', color: COLORS.slate, fontSize: 10, marginTop: 40, letterSpacing: 1 },
});
