import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, HelperText, ProgressBar, RadioButton, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignupScreen() {
    const router = useRouter();
    const theme = useTheme();
    const [step, setStep] = useState(1);
    const [role, setRole] = useState('patient');

    // New Fields
    const [lname, setLname] = useState('');
    const [fname, setFname] = useState('');
    const [mname, setMname] = useState('');
    const [section, setSection] = useState('');
    const [cp, setCp] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Password Strength Logic
    const getPasswordStrength = (pass: string) => {
        if (pass.length === 0) return 0;
        if (pass.length < 6) return 0.3;
        if (pass.length < 10) return 0.6;
        return 1;
    };
    const passwordStrength = getPasswordStrength(password);
    const strengthColor = passwordStrength < 0.4 ? 'red' : passwordStrength < 0.8 ? 'orange' : 'green';

    const handleNext = () => {
        if (step === 1 && !role) return Alert.alert('Selection Required', 'Please select a role.');
        if (step === 2 && (!lname || !fname || !section || !cp)) return Alert.alert('Incomplete', 'Please fill in required personal details.');
        setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
        else router.back();
    };

    const handleSignUp = async () => {
        if (!username || !email || !password || !confirmPassword) {
            return Alert.alert('Incomplete', 'Please fill in all account details.');
        }

        if (password !== confirmPassword) {
            return Alert.alert('Error', 'Passwords do not match');
        }

        setLoading(true);
        try {
            const userData = {
                lname,
                fname,
                mname,
                section,
                cp,
                username,
                password,
                email,
                role
            };

            const response = await axios.post('http://100.100.100.102:9000/fnapp/user/', userData);

            if (response.status === 200 || response.status === 201) {
                Alert.alert('Success', 'Account created successfully!', [
                    { text: 'OK', onPress: () => router.replace('/auth/login') }
                ]);
            } else {
                Alert.alert('Error', 'Failed to create account. Please try again.');
            }

        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Network error or server unavailable.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="dark" />

            {/* Header with Progress */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text variant="titleLarge" style={styles.headerTitle}>Create Account</Text>
                <View style={{ width: 40 }} />
            </View>

            <ProgressBar progress={step / 3} color={role === 'doctor' ? '#0f4c75' : '#009688'} style={styles.progressBar} />

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Step 1: Role Selection */}
                {step === 1 && (
                    <View style={styles.stepContainer}>
                        <Text variant="headlineSmall" style={styles.stepTitle}>Who are you?</Text>
                        <Text style={styles.stepSubtitle}>Select your role to get started.</Text>

                        <RadioButton.Group onValueChange={value => setRole(value)} value={role}>
                            <TouchableOpacity style={[styles.roleCard, role === 'patient' && styles.selectedRole]} onPress={() => setRole('patient')}>
                                <View style={styles.roleIcon}>
                                    <Ionicons name="person" size={24} color={role === 'patient' ? '#fff' : '#009688'} />
                                </View>
                                <View style={styles.roleTextContainer}>
                                    <Text style={styles.roleTitle}>Patient</Text>
                                    <Text style={styles.roleDescription}>Book appointments & view records</Text>
                                </View>
                                <RadioButton value="patient" color="#009688" />
                            </TouchableOpacity>

                            <TouchableOpacity style={[styles.roleCard, role === 'doctor' && styles.selectedRoleDoctor]} onPress={() => setRole('doctor')}>
                                <View style={[styles.roleIcon, { backgroundColor: role === 'doctor' ? '#fff' : '#e3f2fd' }]}>
                                    <Ionicons name="medkit" size={24} color={role === 'doctor' ? '#0f4c75' : '#0f4c75'} />
                                </View>
                                <View style={styles.roleTextContainer}>
                                    <Text style={styles.roleTitle}>Doctor / Staff</Text>
                                    <Text style={styles.roleDescription}>Manage patients & schedules</Text>
                                </View>
                                <RadioButton value="doctor" color="#0f4c75" />
                            </TouchableOpacity>
                        </RadioButton.Group>
                    </View>
                )}

                {/* Step 2: Personal Details */}
                {step === 2 && (
                    <View style={styles.stepContainer}>
                        <Text variant="headlineSmall" style={styles.stepTitle}>Personal Details</Text>
                        <Text style={styles.stepSubtitle}>Fill in your basic information.</Text>

                        <TextInput label="Last Name" value={lname} onChangeText={setLname} mode="outlined" style={styles.input} />
                        <TextInput label="First Name" value={fname} onChangeText={setFname} mode="outlined" style={styles.input} />
                        <TextInput label="Middle Name" value={mname} onChangeText={setMname} mode="outlined" style={styles.input} />
                        <TextInput label="Section" value={section} onChangeText={setSection} mode="outlined" style={styles.input} />
                        <TextInput label="Cp No." value={cp} onChangeText={setCp} mode="outlined" keyboardType="phone-pad" style={styles.input} />
                    </View>
                )}

                {/* Step 3: Account Details */}
                {step === 3 && (
                    <View style={styles.stepContainer}>
                        <Text variant="headlineSmall" style={styles.stepTitle}>Account Security</Text>
                        <Text style={styles.stepSubtitle}>Set up your login credentials.</Text>

                        <TextInput label="Username" value={username} onChangeText={setUsername} mode="outlined" style={styles.input} autoCapitalize="none" />
                        <TextInput label="Email" value={email} onChangeText={setEmail} mode="outlined" keyboardType="email-address" style={styles.input} autoCapitalize="none" />

                        <TextInput
                            label="Password"
                            value={password}
                            onChangeText={setPassword}
                            mode="outlined"
                            secureTextEntry={!showPassword}
                            right={<TextInput.Icon icon={showPassword ? "eye-off" : "eye"} onPress={() => setShowPassword(!showPassword)} />}
                            style={styles.input}
                        />

                        <View style={styles.strengthContainer}>
                            <Text style={{ color: strengthColor, marginBottom: 5 }}>Strength: {passwordStrength < 0.4 ? 'Weak' : passwordStrength < 0.8 ? 'Medium' : 'Strong'}</Text>
                            <ProgressBar progress={passwordStrength} color={strengthColor} style={{ height: 6, borderRadius: 3 }} />
                        </View>

                        <TextInput
                            label="Confirm Password"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            mode="outlined"
                            secureTextEntry={!showPassword}
                            style={styles.input}
                        />
                        {confirmPassword !== '' && password !== confirmPassword && (
                            <HelperText type="error" visible={true}>
                                Passwords do not match
                            </HelperText>
                        )}


                        <View style={styles.termsContainer}>
                            <Ionicons name="checkbox" size={20} color={role === 'doctor' ? '#0f4c75' : '#009688'} />
                            <Text style={styles.termsText}>I agree to the Terms of Service & Privacy Policy</Text>
                        </View>
                    </View>
                )}

            </ScrollView>

            {/* Footer Navigation */}
            <View style={styles.footer}>
                {step < 3 ? (
                    <Button
                        mode="contained"
                        onPress={handleNext}
                        style={[styles.nextButton, { backgroundColor: role === 'doctor' ? '#0f4c75' : '#009688' }]}
                    >
                        Next Step
                    </Button>
                ) : (
                    <Button
                        mode="contained"
                        onPress={handleSignUp}
                        loading={loading}
                        disabled={loading}
                        style={[styles.nextButton, { backgroundColor: role === 'doctor' ? '#0f4c75' : '#009688' }]}
                    >
                        Create Account
                    </Button>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontWeight: 'bold',
        fontSize: 18,
    },
    progressBar: {
        height: 4,
    },
    scrollContent: {
        padding: 24,
    },
    stepContainer: {
        marginTop: 10,
    },
    stepTitle: {
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#333',
    },
    stepSubtitle: {
        color: '#757575',
        marginBottom: 24,
        fontSize: 16,
    },
    input: {
        marginBottom: 16,
        backgroundColor: '#f9f9f9',
    },
    roleCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 12,
        marginBottom: 16,
        backgroundColor: '#fff',
    },
    selectedRole: {
        backgroundColor: '#e0f2f1', // Light teal
        borderColor: '#009688',
    },
    selectedRoleDoctor: {
        backgroundColor: '#e3f2fd', // Light blue
        borderColor: '#0f4c75',
    },
    roleIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#009688',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    roleTextContainer: {
        flex: 1,
    },
    roleTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    roleDescription: {
        fontSize: 14,
        color: '#757575',
    },
    strengthContainer: {
        marginBottom: 16,
    },
    termsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
    },
    termsText: {
        marginLeft: 10,
        color: '#666',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    nextButton: {
        paddingVertical: 6,
        borderRadius: 8,
    },
});
