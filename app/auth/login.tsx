import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View, TouchableOpacity, Alert } from "react-native";
import { Button, Text, TextInput, useTheme, ActivityIndicator } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppSettingsContext } from "../main/_context";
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

export default function LoginScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { setUserId, setUserRole, setUserName } = useContext(AppSettingsContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(AUTH_ENDPOINTS.login, { email, password });
      
      if (response.data.success) {
        const { id, role, fullName } = response.data.user;
        setUserId(id.toString());
        setUserRole(role);
        setUserName(fullName);
        
        if (role === 'ADMIN') {
          router.replace('/auth/administrator/admindashboard');
        } else {
          router.replace('/main');
        }
      } else {
        Alert.alert("Login Failed", response.data.message || "Invalid credentials");
      }
    } catch (error: any) {
      console.error("Login Error:", error);
      Alert.alert("Network Error", "Could not connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={["#0D9488", COLORS.secondary, "#000"]} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            
            <View style={styles.header}>
               <View style={styles.logoCircle}>
                  <Image source={require('../../assets/images/hospital_logo.png')} style={styles.logo} resizeMode="contain" />
               </View>
               <Text variant="headlineMedium" style={styles.title}>Far North Luzon</Text>
               <Text variant="titleMedium" style={styles.subtitle}>Hospital Information System</Text>
            </View>

            <View style={styles.formCard}>
                <Text style={styles.formTitle}>ACCOUNT LOGIN</Text>
                
                <TextInput
                  label="Email Address"
                  value={email}
                  onChangeText={setEmail}
                  mode="outlined"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                  left={<TextInput.Icon icon="email-outline" color={COLORS.slate} />}
                  outlineColor={COLORS.slate + "40"}
                  activeOutlineColor={COLORS.primary}
                />

                <TextInput
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  mode="outlined"
                  secureTextEntry={!showPassword}
                  style={styles.input}
                  left={<TextInput.Icon icon="lock-outline" color={COLORS.slate} />}
                  right={<TextInput.Icon icon={showPassword ? "eye-off" : "eye"} color={COLORS.slate} onPress={() => setShowPassword(!showPassword)} />}
                  outlineColor={COLORS.slate + "40"}
                  activeOutlineColor={COLORS.primary}
                />

                <TouchableOpacity style={styles.forgotPass}>
                    <Text style={{ color: COLORS.accent, fontWeight: 'bold' }}>Forgot Password?</Text>
                </TouchableOpacity>

                <Button
                  mode="contained"
                  onPress={handleLogin}
                  disabled={loading}
                  style={styles.loginBtn}
                  buttonColor={COLORS.primary}
                  contentStyle={{ height: 56 }}
                >
                  {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginBtnText}>LOGIN TO SYSTEM</Text>}
                </Button>

                <View style={styles.signupContainer}>
                  <Text style={{ color: COLORS.slate }}>Don't have an account? </Text>
                  <TouchableOpacity onPress={() => router.push('/auth/signup')}>
                    <Text style={{ color: COLORS.accent, fontWeight: "bold" }}>Sign Up</Text>
                  </TouchableOpacity>
                </View>
            </View>

            <Text style={styles.footer}>© 2026 FNLGHTC HIS • Secure V.2.1</Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617" },
  scrollContent: { padding: 24, justifyContent: "center", minHeight: "100%" },
  header: { alignItems: "center", marginBottom: 40 },
  logoCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  logo: { width: 70, height: 70 },
  title: { fontWeight: "bold", color: "#fff", letterSpacing: 1 },
  subtitle: { color: COLORS.slate, letterSpacing: 0.5, marginTop: 4 },
  
  formCard: { 
     backgroundColor: 'rgba(15, 23, 42, 0.4)', 
     padding: 24, 
     borderRadius: 24, 
     borderWidth: 1, 
     borderColor: 'rgba(255,255,255,0.05)',
  },
  formTitle: { fontSize: 13, fontWeight: 'bold', color: COLORS.primary, letterSpacing: 2, marginBottom: 24, textAlign: 'center' },
  input: { marginBottom: 16, backgroundColor: 'transparent' },
  forgotPass: { alignSelf: 'flex-end', marginBottom: 24 },
  loginBtn: { borderRadius: 16, elevation: 8, shadowColor: COLORS.primary },
  loginBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
  signupContainer: { flexDirection: "row", justifyContent: "center", marginTop: 24 },
  footer: { textAlign: "center", color: 'rgba(148, 163, 184, 0.4)', fontSize: 11, marginTop: 40, letterSpacing: 1 },
});
