
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Alert, Dimensions, KeyboardAvoidingView, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Switch, Text, TextInput, useTheme } from 'react-native-paper';
import Animated, { Easing, FadeInDown, FadeInUp, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
    const router = useRouter();
    const theme = useTheme();
    const [isDoctor, setIsDoctor] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isBiometricSupported, setIsBiometricSupported] = useState(false);

    // Animation Values
    const bgTranslateY = useSharedValue(0);

    // Healthcare Colors
    const primaryColor = isDoctor ? '#0f4c75' : '#009688'; // Deep Blue for Doctor, Teal for Patient
    const accentColor = isDoctor ? '#3282b8' : '#80cbc4';
    const gradientColors: [string, string, ...string[]] = isDoctor
        ? ['#0f4c75', '#1b262c', '#0f4c75']
        : ['#009688', '#e0f2f1', '#009688'];

    useEffect(() => {
        (async () => {
            const compatible = await LocalAuthentication.hasHardwareAsync();
            setIsBiometricSupported(compatible);
        })();

        // Background Animation
        bgTranslateY.value = withRepeat(
            withTiming(-50, { duration: 10000, easing: Easing.inOut(Easing.quad) }),
            -1,
            true
        );
    }, []);

    const animatedBgStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: bgTranslateY.value }],
    }));

    const handleLogin = () => {
        if (email && password) {
            router.replace('/main');
        } else {
            Alert.alert('Error', 'Please enter email and password');
        }
    };

    const handleBiometricAuth = async () => {
        try {
            const savedBiometrics = await LocalAuthentication.isEnrolledAsync();
            if (!savedBiometrics) {
                return Alert.alert('Biometric record not found', 'Please verify your identity with your password', [{ text: 'OK' }]);
            }

            const result = await LocalAuthentication.authenticateAsync({
                promptMessage: isDoctor ? 'Doctor Access Verification' : 'Patient Secure Login',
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

            {/* Animated Background */}
            <Animated.View style={[styles.backgroundContainer, animatedBgStyle]}>
                <LinearGradient
                    colors={gradientColors}
                    style={styles.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                />
                {/* Decorative Circles */}
                <View style={[styles.circle, { top: -100, left: -50, width: 300, height: 300, backgroundColor: 'rgba(255,255,255,0.1)' }]} />
                <View style={[styles.circle, { bottom: -50, right: -100, width: 400, height: 400, backgroundColor: 'rgba(255,255,255,0.05)' }]} />
            </Animated.View>

            <View style={styles.contentContainer}>
                {/* Header Section */}
                <Animated.View entering={FadeInDown.delay(200).duration(1000)} style={styles.header}>
                    <View style={[styles.logoContainer, { shadowColor: primaryColor }]}>
                        <Ionicons name="medical" size={40} color={primaryColor} />
                    </View>
                    <Text variant="headlineMedium" style={[styles.title]}>
                        {isDoctor ? 'Doctor Login' : 'Patient Portal'}
                    </Text>
                    <Text variant="bodyMedium" style={styles.subtitle}>
                        FNLGHTC H.I.S. Access
                    </Text>
                </Animated.View>

                {/* Role Toggle */}
                <Animated.View entering={FadeInDown.delay(400).duration(1000)} style={styles.toggleContainer}>
                    <Text style={[styles.toggleLabel, !isDoctor && styles.activeToggle]}>Patient</Text>
                    <Switch
                        value={isDoctor}
                        onValueChange={setIsDoctor}
                        color={primaryColor}
                        trackColor={{ false: '#e0e0e0', true: '#b3e5fc' }}
                        style={{ marginHorizontal: 10 }}
                    />
                    <Text style={[styles.toggleLabel, isDoctor && styles.activeToggle]}>Doctor</Text>
                </Animated.View>

                {/* Glassmorphism Form Card */}
                <Animated.View entering={FadeInUp.delay(600).springify()} style={styles.cardContainer}>
                    <BlurView intensity={80} tint="light" style={styles.blurContainer}>
                        <View style={styles.formContent}>
                            <TextInput
                                label="Email / ID"
                                value={email}
                                onChangeText={setEmail}
                                mode="outlined"
                                left={<TextInput.Icon icon={isDoctor ? "doctor" : "account"} color={primaryColor} />}
                                style={styles.input}
                                outlineColor="rgba(0,0,0,0.1)"
                                activeOutlineColor={primaryColor}
                                theme={{ roundness: 12 }}
                            />

                            <TextInput
                                label="Password"
                                value={password}
                                onChangeText={setPassword}
                                mode="outlined"
                                secureTextEntry={!showPassword}
                                left={<TextInput.Icon icon="lock" color={primaryColor} />}
                                right={<TextInput.Icon icon={showPassword ? "eye-off" : "eye"} onPress={() => setShowPassword(!showPassword)} />}
                                style={styles.input}
                                outlineColor="rgba(0,0,0,0.1)"
                                activeOutlineColor={primaryColor}
                                theme={{ roundness: 12 }}
                            />

                            <TouchableOpacity onPress={() => console.log('Forgot Password')}>
                                <Text style={[styles.forgotPassword, { color: primaryColor }]}>Forgot Password?</Text>
                            </TouchableOpacity>

                            <Button
                                mode="contained"
                                onPress={handleLogin}
                                style={[styles.loginButton, { backgroundColor: primaryColor }]}
                                contentStyle={{ height: 56 }}
                                labelStyle={{ fontSize: 18, fontWeight: 'bold', letterSpacing: 1 }}
                            >
                                LOGIN
                            </Button>

                            {isBiometricSupported && (
                                <TouchableOpacity style={styles.biometricButton} onPress={handleBiometricAuth}>
                                    <View style={[styles.biometricIconCircle, { borderColor: primaryColor }]}>
                                        <Ionicons name="finger-print" size={28} color={primaryColor} />
                                    </View>
                                    <Text style={{ color: primaryColor, marginTop: 8, fontSize: 12, fontWeight: '600' }}>Biometric Access</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </BlurView>
                </Animated.View>

                {/* Footer */}
                <Animated.View entering={FadeInUp.delay(800)} style={styles.footer}>
                    <Text style={styles.footerText}>New to the system?</Text>
                    <TouchableOpacity onPress={() => router.push('/auth/signup')}>
                        <Text style={[styles.signupLink, { color: 'white' }]}>Create Account</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1b262c',
    },
    backgroundContainer: {
        ...StyleSheet.absoluteFillObject,
        top: -50,
        height: height + 100,
    },
    gradient: {
        flex: 1,
    },
    circle: {
        position: 'absolute',
        borderRadius: 1000,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
    },
    logoContainer: {
        width: 90,
        height: 90,
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        elevation: 10,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    title: {
        fontWeight: 'bold',
        letterSpacing: 0.5,
        color: 'white',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    subtitle: {
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
        fontSize: 14,
        letterSpacing: 1,
    },
    toggleContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        alignSelf: 'center',
    },
    toggleLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        fontWeight: '600',
    },
    activeToggle: {
        color: 'white',
        fontWeight: 'bold',
    },
    cardContainer: {
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    blurContainer: {
        padding: 0,
        backgroundColor: 'rgba(255,255,255,0.7)', // Fallback opacity for blur
    },
    formContent: {
        padding: 24,
        backgroundColor: 'rgba(255,255,255,0.5)', // Additional layer for readability
    },
    input: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        marginBottom: 16,
    },
    forgotPassword: {
        textAlign: 'right',
        marginBottom: 24,
        fontWeight: '600',
        fontSize: 13,
    },
    loginButton: {
        borderRadius: 16,
        elevation: 4,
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
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.5)',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 10,
    },
    footerText: {
        color: 'rgba(255,255,255,0.7)',
        marginRight: 6,
    },
    signupLink: {
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    },
});
