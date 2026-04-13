import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../main/_components';

export default function VerifyScreen() {
    const theme = useTheme();
    const router = useRouter();

    return (
        <View style={styles.container}>
            <LinearGradient colors={["#0D9488", "#0F172A"]} style={StyleSheet.absoluteFill} />
            <SafeAreaView style={{ flex: 1 }}>
                <View style={styles.content}>
                    <View style={[styles.iconCircle, { backgroundColor: COLORS.primary + '20', borderColor: COLORS.primary + '40' }]}>
                        <Ionicons name="checkmark-circle" size={100} color={COLORS.primary} />
                    </View>
                    
                    <Text variant="headlineSmall" style={styles.title}>Registration Complete</Text>
                    <Text variant="bodyLarge" style={styles.subtitle}>
                        Thank you for choosing Far North Luzon General Hospital. Your electronic health record is now active.
                    </Text>

                    <Button 
                        mode="contained" 
                        onPress={() => router.replace('/auth/login')}
                        style={styles.button}
                        buttonColor={COLORS.primary}
                        contentStyle={{ height: 56 }}
                        labelStyle={{ fontWeight: 'bold' }}
                    >
                        RETURN TO LOGIN
                    </Button>
                </View>
                
                <Text style={styles.footer}>© 2026 FNLGHTC • Secure Portal</Text>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#020617' },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
    iconCircle: { width: 160, height: 160, borderRadius: 80, justifyContent: 'center', alignItems: 'center', marginBottom: 40, borderWidth: 2 },
    title: { color: '#fff', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 16, letterSpacing: 1 },
    subtitle: { color: COLORS.slate, fontSize: 15, textAlign: 'center', marginBottom: 50, lineHeight: 24 },
    button: { width: '100%', borderRadius: 16, elevation: 8, shadowColor: COLORS.primary },
    footer: { textAlign: "center", color: 'rgba(148, 163, 184, 0.4)', fontSize: 11, marginBottom: 20, letterSpacing: 1 },
});
