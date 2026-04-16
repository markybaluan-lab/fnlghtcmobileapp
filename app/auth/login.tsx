import { Ionicons } from '@expo/vector-icons';
import axios from "axios";
import { BlurView } from 'expo-blur';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from "expo-router";
import { StatusBar } from 'expo-status-bar';
import React, { useContext, useEffect, useState } from "react";
import { Alert, Dimensions, Image, KeyboardAvoidingView, Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import { Button, Text, TextInput, useTheme } from "react-native-paper";
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { AUTH_ENDPOINTS } from "../main/_config";
import { AppSettingsContext } from "../main/_context";
import { MainBackground, COLORS } from "../main/_components"; 

const { width, height } = Dimensions.get('window');
const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

export default function LoginScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { setUserId, setUserRole, setUserName } = useContext(AppSettingsContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isBiometricSupported, setIsBiometricSupported] = useState(false);

  useEffect(() => {
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsBiometricSupported(compatible);
    })();
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(AUTH_ENDPOINTS.login, { email, password });

      if (response.data.success) {
        const userData = response.data.data;
        const { id, role, fullName } = userData;
        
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
      let errorMessage = "Could not connect to server. Please check your internet connection.";
      if (error.response) {
        errorMessage = error.response.data.message || "Invalid credentials. Please try again.";
      } else if (error.request) {
        errorMessage = "No response from server. Please try again later.";
      }
      Alert.alert("Login Error", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricAuth = async () => {
    try {
      const savedBiometrics = await LocalAuthentication.isEnrolledAsync();
      if (!savedBiometrics) {
        return Alert.alert('Biometric record not found', 'Please verify your identity with your password', [{ text: 'OK' }]);
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Hospital System Secure Login',
        fallbackLabel: 'Enter Password',
      });

      if (result.success) {
        router.replace('/main');
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <StatusBar style="light" />

      <MainBackground>
        <View style={styles.contentContainer}>
          {/* Header Section */}
          <Animated.View entering={FadeInDown.delay(200).duration(1000)} style={styles.header}>
            <View style={styles.logoContainer}>
              <Image
                source={require('../../assets/images/hospital_logo.png')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <Text variant="headlineMedium" style={styles.title}>
              FNLGHTC
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              Hospital Multi-Information System
            </Text>
          </Animated.View>

          {/* Glassmorphism Form Card */}
          <Animated.View entering={FadeInUp.delay(600).springify()} style={styles.cardContainer}>
            <BlurView intensity={40} tint="light" style={styles.blurContainer}>
              <View style={styles.formContent}>
                <TextInput
                  label="Email Address"
                  value={email}
                  onChangeText={setEmail}
                  mode="outlined"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  left={<TextInput.Icon icon="email-outline" color="#2DD4BF" />}
                  style={styles.input}
                  outlineColor="rgba(255,255,255,0.2)"
                  activeOutlineColor="#2DD4BF"
                  textColor="#FFF"
                  theme={{ colors: { onSurfaceVariant: 'rgba(255,255,255,0.6)' }, roundness: 16 }}
                />

                <TextInput
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  mode="outlined"
                  secureTextEntry={!showPassword}
                  left={<TextInput.Icon icon="lock" color="#2DD4BF" />}
                  right={<TextInput.Icon icon={showPassword ? "eye-off" : "eye"} color="rgba(255,255,255,0.6)" onPress={() => setShowPassword(!showPassword)} />}
                  style={styles.input}
                  outlineColor="rgba(255,255,255,0.2)"
                  activeOutlineColor="#2DD4BF"
                  textColor="#FFF"
                  theme={{ colors: { onSurfaceVariant: 'rgba(255,255,255,0.6)' }, roundness: 16 }}
                />

                <TouchableOpacity onPress={() => { }}>
                  <Text style={[styles.forgotPassword, { color: '#2DD4BF' }]}>Forgot Password?</Text>
                </TouchableOpacity>

                <Button
                  mode="contained"
                  onPress={handleLogin}
                  loading={loading}
                  disabled={loading}
                  style={styles.loginButton}
                  buttonColor="#2DD4BF"
                  contentStyle={{ height: 56 }}
                  labelStyle={{ fontSize: 16, fontWeight: '900', letterSpacing: 1, color: '#0F172A' }}
                >
                  LOGIN
                </Button>

                {isBiometricSupported && (
                  <TouchableOpacity style={styles.biometricButton} onPress={handleBiometricAuth}>
                    <View style={[styles.biometricIconCircle, { borderColor: 'rgba(45, 212, 191, 0.4)', backgroundColor: 'rgba(45, 212, 191, 0.15)' }]}>
                      <Ionicons name="finger-print" size={28} color="#2DD4BF" />
                    </View>
                    <Text style={{ color: 'rgba(255,255,255,0.8)', marginTop: 8, fontSize: 12, fontWeight: '700' }}>Biometric Access</Text>
                  </TouchableOpacity>
                )}
              </View>
            </BlurView>
          </Animated.View>

          {/* Footer */}
          <Animated.View entering={FadeInUp.delay(800)} style={styles.footerContainer}>
            <View style={styles.footer}>
              <Text style={styles.footerText}>New to the system?</Text>
              <TouchableOpacity onPress={() => router.push('/auth/signup')}>
                <Text style={styles.signupLink}>Create Account</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.versionText}>System Version: 2.1.0</Text>
          </Animated.View>
        </View>
      </MainBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    width: 100,
    height: 100,
    backgroundColor: 'rgba(255,255,255,1)',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'rgba(45, 212, 191, 0.5)',
  },
  logoImage: {
    width: 85,
    height: 85,
  },
  title: {
    fontWeight: '900',
    letterSpacing: 2,
    color: '#FFF',
    fontSize: 28,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
    fontSize: 14,
    letterSpacing: 1,
    fontWeight: '600'
  },
  cardContainer: {
    borderRadius: 32,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: GLASS_BORDER,
  },
  blurContainer: {
    padding: 0,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  formContent: {
    padding: 24,
  },
  input: {
    backgroundColor: 'rgba(0,0,0,0.15)',
    marginBottom: 16,
  },
  forgotPassword: {
    textAlign: 'right',
    marginBottom: 24,
    fontWeight: '900',
    fontSize: 13,
  },
  loginButton: {
    borderRadius: 20,
    elevation: 8,
    shadowColor: '#2DD4BF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    marginBottom: 24,
  },
  biometricButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  biometricIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    color: 'rgba(255,255,255,0.6)',
    marginRight: 6,
    fontWeight: '600'
  },
  signupLink: {
    fontWeight: '900',
    color: '#FFF',
    textDecorationLine: 'underline',
  },
  versionText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 10,
    marginTop: 16,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    fontWeight: '900'
  },
});
