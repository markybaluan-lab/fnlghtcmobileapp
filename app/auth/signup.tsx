import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View, Alert } from "react-native";
import { Button, HelperText, IconButton, Text, TextInput, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import { AUTH_ENDPOINTS } from "../main/_config";

const COLORS = {
  primary: "#0D9488", // Teal
  secondary: "#0F172A", // Navy Blue
  accent: "#2DD4BF", // Light Teal
  background: "#F8FAFC",
  white: "#FFFFFF",
  slate: "#64748B",
  error: "#EF4444",
};

export default function SignupScreen() {
  const router = useRouter();
  const theme = useTheme();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!formData.email || !formData.password || !formData.fullName) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(AUTH_ENDPOINTS.signup, {
         email: formData.email,
         password: formData.password,
         fullName: formData.fullName,
         role: 'PATIENT' // Default to patient for mobile signups
      });
      
      if (response.data.success) {
        Alert.alert("Success", "Account created successfully!");
        router.replace('/auth/verify');
      } else {
        Alert.alert("Signup Failed", response.data.message || "Something went wrong");
      }
    } catch (error: any) {
      console.error("Signup Error:", error);
      Alert.alert("Network Error", "Could not connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={["#0D9488", COLORS.secondary, "#000"]} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
           <View style={styles.header}>
              <IconButton icon="arrow-left" iconColor="#fff" onPress={() => router.back()} />
              <Text variant="headlineSmall" style={styles.headerTitle}>Create Account</Text>
           </View>

           <ScrollView contentContainerStyle={styles.scrollContent}>
               <View style={styles.formCard}>
                  <Text style={styles.formLabel}>FULL NAME</Text>
                  <TextInput
                    value={formData.fullName}
                    onChangeText={(val) => setFormData({ ...formData, fullName: val })}
                    mode="outlined"
                    placeholder="Enter your full name"
                    style={styles.input}
                    left={<TextInput.Icon icon="account-outline" color={COLORS.slate} />}
                    outlineColor="rgba(255,255,255,0.1)"
                    activeOutlineColor={COLORS.primary}
                  />

                  <Text style={styles.formLabel}>EMAIL ADDRESS</Text>
                  <TextInput
                    value={formData.email}
                    onChangeText={(val) => setFormData({ ...formData, email: val })}
                    mode="outlined"
                    placeholder="Enter your email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={styles.input}
                    left={<TextInput.Icon icon="email-outline" color={COLORS.slate} />}
                    outlineColor="rgba(255,255,255,0.1)"
                    activeOutlineColor={COLORS.primary}
                  />

                  <Text style={styles.formLabel}>SECURE PASSWORD</Text>
                  <TextInput
                    value={formData.password}
                    onChangeText={(val) => setFormData({ ...formData, password: val })}
                    mode="outlined"
                    secureTextEntry
                    placeholder="Create a password"
                    style={styles.input}
                    left={<TextInput.Icon icon="lock-outline" color={COLORS.slate} />}
                    outlineColor="rgba(255,255,255,0.1)"
                    activeOutlineColor={COLORS.primary}
                  />

                  <Button
                    mode="contained"
                    onPress={handleSignup}
                    loading={loading}
                    disabled={loading}
                    style={styles.signupBtn}
                    buttonColor={COLORS.primary}
                    contentStyle={{ height: 56 }}
                  >
                    CREATE ACCOUNT
                  </Button>

                  <TouchableOpacity onPress={() => router.back()} style={styles.footerLink}>
                    <Text style={{ color: COLORS.slate }}>Already have an account? <Text style={{ color: COLORS.accent, fontWeight: 'bold' }}>Login</Text></Text>
                  </TouchableOpacity>
               </View>
           </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617" },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingTop: 10 },
  headerTitle: { color: "#fff", fontWeight: "bold", marginLeft: 8 },
  scrollContent: { padding: 24, paddingBottom: 60 },
  formCard: { 
    backgroundColor: 'rgba(15, 23, 42, 0.4)', 
    padding: 24, 
    borderRadius: 24, 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.05)',
  },
  formLabel: { color: COLORS.primary, fontSize: 11, fontWeight: 'bold', letterSpacing: 1, marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: 'transparent' },
  signupBtn: { marginTop: 32, borderRadius: 16, elevation: 8, shadowColor: COLORS.primary },
  footerLink: { marginTop: 24, alignItems: 'center' },
});
