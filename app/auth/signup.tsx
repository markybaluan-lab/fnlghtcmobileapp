import { AUTH_ENDPOINTS } from '@/app/main/_config';
import { GlobalStore } from '@/app/store';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import axios from 'axios';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Checkbox, ProgressBar, Text, TextInput } from 'react-native-paper';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { MainBackground, AnimatedView } from '../main/_components';

const GLASS_BORDER = 'rgba(255, 255, 255, 0.2)';

export default function SignupScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const [fname, setFname] = useState('');
  const [mname, setMname] = useState('');
  const [lname, setLname] = useState('');
  const [dob, setDob] = useState<Date>(new Date(2000, 0, 1));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [sex, setSex] = useState('Male');
  const [civilStatus, setCivilStatus] = useState('Single');
  const [bloodType, setBloodType] = useState('Unknown');

  const [houseNo, setHouseNo] = useState('');
  const [barangay, setBarangay] = useState('');
  const [municipality, setMunicipality] = useState('Luna');
  const [province, setProvince] = useState('Apayao');
  const [zip, setZip] = useState('3813');

  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [philhealth, setPhilhealth] = useState('');
  const [isSeniorOrPWD, setIsSeniorOrPWD] = useState(false);

  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyRelation, setEmergencyRelation] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [idImage, setIdImage] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    if (step === 1 && (!fname || !lname)) return Alert.alert('Required', 'Please enter your first and last name.');
    if (step === 2 && (!barangay || !municipality)) return Alert.alert('Required', 'Please provide your address details.');
    if (step === 4 && (!emergencyName || !emergencyPhone)) return Alert.alert('Required', 'Please provide your emergency contact details.');
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else router.back();
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) setDob(selectedDate);
  };

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setIdImage(result.assets[0].uri);
    }
  };

  const formatPhoneNumber = (text: string) => {
    let cleaned = text.replace(/\D/g, '');
    if (cleaned.length > 10) cleaned = cleaned.substring(0, 10);
    setMobile(cleaned);
  };

  const getPasswordStrength = (pass: string) => {
    if (pass.length === 0) return 0;
    if (pass.length < 6) return 0.3;
    if (pass.length < 10) return 0.6;
    return 1;
  };

  const passwordStrength = getPasswordStrength(password);
  const strengthColor = passwordStrength < 0.4 ? '#EF4444' : passwordStrength < 0.8 ? '#FBBF24' : '#34D399';

  const handleSignUp = async () => {
    if (!privacyAgreed) return Alert.alert('Privacy Act', 'Please agree to the Data Privacy Act to proceed.');
    if (password !== confirmPassword) return Alert.alert('Error', 'Passwords do not match.');
    if (passwordStrength < 0.4) return Alert.alert('Weak Password', 'Please use a stronger password.');

    setLoading(true);
    try {
      const fullName = `${fname} ${mname ? mname + ' ' : ''}${lname}`.trim();
      const dobFormatted = `${(dob.getMonth() + 1).toString().padStart(2, '0')}-${dob.getDate().toString().padStart(2, '0')}-${dob.getFullYear()}`;

      const userData = {
        fullName,
        email,
        password,
        roleName: 'Patient',
        mobileNumber: '+63' + mobile,
        nationality: province === 'Apayao' ? 'Filipino' : 'Other',
        currentAddress: `${houseNo} ${barangay}, ${municipality}, ${province}`,
        dateOfBirth: dobFormatted,
        gender: sex,
        civilStatus,
        philhealthNumber: philhealth,
        bloodType: bloodType === 'Unknown' ? null : bloodType,
        emergencyContactName: emergencyName,
        emergencyContactRelationship: emergencyRelation,
        emergencyContactNumber: emergencyPhone,
      };

      const response = await axios.post(AUTH_ENDPOINTS.signup, userData);

      if (response.data.success) {
        GlobalStore.patientProfile = { ...userData, auth: { username, password } };

        setLoading(false);
        Alert.alert(
          'Registration Successful',
          'Your account has been created successfully. Welcome to FNLGHTC!',
          [{ text: 'Proceed to Login', onPress: () => router.replace('/auth/login') }]
        );
      } else {
        throw new Error(response.data.message || 'Registration failed');
      }
    } catch (err: any) {
      console.error('Registration Error:', err);
      setLoading(false);
      const errorMessage = err.response?.data?.message || err.message || 'Network error. Please try again.';
      Alert.alert('Registration Error', errorMessage);
    }
  };

  const ThemedInput = (props: any) => (
    <TextInput
      mode="outlined"
      style={styles.input}
      outlineColor="rgba(255,255,255,0.2)"
      activeOutlineColor="#2DD4BF"
      textColor="#FFF"
      theme={{ colors: { onSurfaceVariant: 'rgba(255,255,255,0.6)' }, roundness: 12 }}
      {...props}
    />
  );

  const renderStep1 = () => (
    <AnimatedView delay={100} style={styles.stepContainer}>
      <Text variant="headlineSmall" style={styles.stepTitle}>Personal Information</Text>
      <Text style={styles.stepSubtitle}>Ensure details match your official documents.</Text>

      <ThemedInput label="First Name" value={fname} onChangeText={setFname} />
      <ThemedInput label="Middle Name (Optional)" value={mname} onChangeText={setMname} />
      <ThemedInput label="Last Name" value={lname} onChangeText={setLname} />

      <TouchableOpacity onPress={() => setShowDatePicker(true)}>
        <ThemedInput
          label="Date of Birth"
          value={dob.toLocaleDateString()}
          editable={false}
          right={<TextInput.Icon icon="calendar" color="#2DD4BF" onPress={() => setShowDatePicker(true)} />}
        />
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker value={dob} mode="date" display="default" onChange={handleDateChange} />
      )}

      <View style={styles.row}>
        <View style={{ flex: 1, marginRight: 10 }}>
          <Text style={styles.label}>Sex at Birth</Text>
          <View style={styles.segment}>
            {['Male', 'Female'].map(s => (
              <TouchableOpacity key={s} style={[styles.segmentBtn, sex === s && styles.segmentBtnActive]} onPress={() => setSex(s)}>
                <Text style={[styles.segmentText, sex === s && styles.segmentTextActive]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Civil Status</Text>
          <ThemedInput value={civilStatus} onChangeText={setCivilStatus} />
        </View>
      </View>

      <View style={{ marginTop: 8 }}>
        <Text style={styles.label}>Blood Type (Optional)</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bloodTypeContainer}>
          {['Unknown', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[styles.bloodChip, bloodType === type && styles.bloodChipActive]}
              onPress={() => setBloodType(type)}
            >
              <Text style={[styles.bloodText, bloodType === type && styles.bloodTextActive]}>{type}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </AnimatedView>
  );

  const renderStep2 = () => (
    <AnimatedView delay={100} style={styles.stepContainer}>
      <Text variant="headlineSmall" style={styles.stepTitle}>Address Information</Text>
      <Text style={styles.stepSubtitle}>Permanent residential address.</Text>

      <ThemedInput label="House No. / Street" value={houseNo} onChangeText={setHouseNo} />
      <ThemedInput label="Barangay" value={barangay} onChangeText={setBarangay} placeholder="e.g. Dagupan" placeholderTextColor="rgba(255,255,255,0.4)" />
      <ThemedInput label="Municipality / City" value={municipality} onChangeText={setMunicipality} />

      <View style={styles.row}>
        <View style={{ flex: 2, marginRight: 10 }}><ThemedInput label="Province" value={province} onChangeText={setProvince} /></View>
        <View style={{ flex: 1 }}><ThemedInput label="ZIP Code" value={zip} onChangeText={setZip} keyboardType="number-pad" /></View>
      </View>
    </AnimatedView>
  );

  const renderStep3 = () => (
    <AnimatedView delay={100} style={styles.stepContainer}>
      <Text variant="headlineSmall" style={styles.stepTitle}>Contact & Clinical</Text>
      <Text style={styles.stepSubtitle}>Required for appointments and records.</Text>

      <ThemedInput
        label="Mobile Number"
        value={mobile}
        onChangeText={formatPhoneNumber}
        keyboardType="phone-pad"
        placeholder="9123456789"
        placeholderTextColor="rgba(255,255,255,0.4)"
        left={<TextInput.Affix text="+63" textStyle={{ color: '#FFF' }} />}
      />
      <ThemedInput label="Email Address (Optional)" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

      <View style={styles.divider} />

      <ThemedInput label="PhilHealth Number (Optional)" value={philhealth} onChangeText={setPhilhealth} keyboardType="number-pad" />

      <View style={styles.checkboxContainer}>
        <Checkbox status={isSeniorOrPWD ? 'checked' : 'unchecked'} onPress={() => setIsSeniorOrPWD(!isSeniorOrPWD)} color="#2DD4BF" uncheckedColor="rgba(255,255,255,0.6)" />
        <Text style={styles.checkboxLabel}>I am a Senior Citizen / PWD</Text>
      </View>
    </AnimatedView>
  );

  const renderStepEmergency = () => (
    <AnimatedView delay={100} style={styles.stepContainer}>
      <Text variant="headlineSmall" style={styles.stepTitle}>Emergency Contact</Text>
      <Text style={styles.stepSubtitle}>Who should we contact in case of emergency?</Text>

      <ThemedInput label="Contact Name" value={emergencyName} onChangeText={setEmergencyName} placeholder="Full Name" placeholderTextColor="rgba(255,255,255,0.4)" />
      <ThemedInput label="Relationship" value={emergencyRelation} onChangeText={setEmergencyRelation} placeholder="e.g. Spouse, Parent, Sibling" placeholderTextColor="rgba(255,255,255,0.4)" />
      <ThemedInput label="Contact Mobile Number" value={emergencyPhone} onChangeText={setEmergencyPhone} keyboardType="phone-pad" placeholder="09123456789" placeholderTextColor="rgba(255,255,255,0.4)" />

      <View style={styles.infoCard}>
        <Ionicons name="shield-checkmark" size={24} color="#34D399" />
        <Text style={styles.infoText}>This information is vital for your safety during hospital visits.</Text>
      </View>
    </AnimatedView>
  );

  const renderStep5 = () => (
    <AnimatedView delay={100} style={styles.stepContainer}>
      <Text variant="headlineSmall" style={styles.stepTitle}>Account Security</Text>
      <Text style={styles.stepSubtitle}>Finalize your portal access.</Text>

      <ThemedInput label="Username" value={username} onChangeText={setUsername} autoCapitalize="none" />
      <ThemedInput label="Password" value={password} onChangeText={setPassword} secureTextEntry={!showPassword} right={<TextInput.Icon icon={showPassword ? "eye-off" : "eye"} color="rgba(255,255,255,0.6)" onPress={() => setShowPassword(!showPassword)} />} />

      <View style={styles.strengthContainer}>
        <ProgressBar progress={passwordStrength} color={strengthColor} style={styles.strengthBar} />
        <Text style={{ color: strengthColor, fontSize: 12, marginTop: 4, fontWeight: '700' }}>Strength: {passwordStrength < 0.4 ? 'Weak' : passwordStrength < 0.8 ? 'Fair' : 'Strong'}</Text>
      </View>

      <ThemedInput label="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={!showPassword} />

      <View style={styles.uploadSection}>
        <Text style={styles.label}>Upload Valid ID (Required for Approval)</Text>
        <TouchableOpacity style={styles.uploadBox} onPress={handlePickImage}>
          {idImage ? (
            <Image source={{ uri: idImage }} style={styles.uploadedImage} />
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Ionicons name="camera-outline" size={32} color="#2DD4BF" />
              <Text style={{ color: '#2DD4BF', marginTop: 5, fontWeight: '700' }}>Front of Valid ID</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.privacyBox}>
        <Checkbox status={privacyAgreed ? 'checked' : 'unchecked'} onPress={() => setPrivacyAgreed(!privacyAgreed)} color="#2DD4BF" uncheckedColor="#FFF" />
        <Text style={styles.privacyText}>
          I agree to the <Text style={styles.linkText}>Terms</Text> and the <Text style={styles.linkText}>Data Privacy Act (RA 10173)</Text>.
        </Text>
      </View>
    </AnimatedView>
  );

  return (
    <MainBackground>
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <BlurView intensity={40} tint="light" style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.branding}>
            <Image source={require('../../assets/images/hospital_logo.png')} style={styles.logo} resizeMode="contain" />
            <View>
              <Text style={styles.hospitalName}>Far North Luzon General Hospital</Text>
              <Text style={styles.portalTitle}>Patient Registration Portal</Text>
            </View>
          </View>
        </BlurView>

        <View style={styles.progressContainer}>
          <ProgressBar progress={step / totalSteps} color="#2DD4BF" style={styles.progressBar} />
          <View style={styles.stepInfo}>
            <Text style={styles.stepText}>STEP {step} OF {totalSteps}</Text>
          </View>
        </View>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderStepEmergency()}
            {step === 5 && renderStep5()}
          </ScrollView>
        </KeyboardAvoidingView>

        <BlurView intensity={40} tint="light" style={styles.footer}>
          {step < totalSteps ? (
            <Button mode="contained" onPress={handleNext} style={styles.actionBtn} buttonColor="#2DD4BF" disabled={step===1 && (!fname || !lname) ? true : false} labelStyle={styles.actionBtnLabel} contentStyle={{ height: 56 }}>Continue</Button>
          ) : (
            <Button mode="contained" onPress={handleSignUp} loading={loading} disabled={loading} style={styles.actionBtn} buttonColor="#34D399" labelStyle={[styles.actionBtnLabel, { color: '#0F172A' }]} contentStyle={{ height: 56 }}>Register Account</Button>
          )}
          {step === 1 && (
            <TouchableOpacity style={styles.loginLink} onPress={() => router.push('/auth/login')}>
              <Text style={styles.loginLinkText}>Already have an account? <Text style={{ fontWeight: '900', color: '#2DD4BF' }}>Sign In</Text></Text>
            </TouchableOpacity>
          )}
        </BlurView>
      </SafeAreaView>
    </MainBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: GLASS_BORDER },
  backBtn: { padding: 5 },
  branding: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 10 },
  logo: { width: 40, height: 40, marginRight: 10, borderWidth: 1, borderColor: GLASS_BORDER, borderRadius: 20 },
  hospitalName: { fontWeight: '900', fontSize: 13, color: '#FFF', lineHeight: 16 },
  portalTitle: { fontSize: 11, color: '#2DD4BF', fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1 },
  progressContainer: { backgroundColor: 'rgba(255,255,255,0.05)' },
  progressBar: { height: 6, backgroundColor: 'rgba(255,255,255,0.1)' },
  stepInfo: { paddingVertical: 5, paddingHorizontal: 16, alignItems: 'center' },
  stepText: { fontSize: 10, fontWeight: '900', color: '#2DD4BF', letterSpacing: 2 },
  scrollContent: { padding: 24, paddingBottom: 60 },
  stepContainer: { flex: 1, padding: 20, borderRadius: 24, borderWidth: 1, borderColor: GLASS_BORDER, backgroundColor: 'rgba(0,0,0,0.15)' },
  stepTitle: { fontWeight: '900', color: '#FFF', marginBottom: 4, fontSize: 24 },
  stepSubtitle: { color: 'rgba(255,255,255,0.6)', marginBottom: 24, fontSize: 14 },
  input: { marginBottom: 16, backgroundColor: 'rgba(0,0,0,0.15)', fontSize: 15 },
  row: { flexDirection: 'row', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '700', color: 'rgba(255,255,255,0.8)', marginBottom: 8 },
  infoCard: { flexDirection: 'row', backgroundColor: 'rgba(52, 211, 153, 0.1)', padding: 16, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(52, 211, 153, 0.3)' },
  infoText: { flex: 1, marginLeft: 10, fontSize: 13, color: '#34D399', lineHeight: 18, fontWeight: '700' },
  segment: { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 12, padding: 4, borderWidth: 1, borderColor: GLASS_BORDER },
  segmentBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  segmentBtnActive: { backgroundColor: 'rgba(45, 212, 191, 0.2)', borderWidth: 1, borderColor: '#2DD4BF' },
  segmentText: { fontSize: 14, color: 'rgba(255,255,255,0.6)', fontWeight: '700' },
  segmentTextActive: { color: '#2DD4BF', fontWeight: '900' },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 10, backgroundColor: 'rgba(255,255,255,0.05)', padding: 10, borderRadius: 12, borderWidth: 1, borderColor: GLASS_BORDER },
  checkboxLabel: { fontSize: 14, color: '#FFF', fontWeight: '700', marginLeft: 5 },
  divider: { height: 1, backgroundColor: GLASS_BORDER, marginVertical: 24 },
  strengthContainer: { marginBottom: 16, marginTop: -8 },
  strengthBar: { height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.1)' },
  uploadSection: { marginBottom: 24 },
  uploadBox: { height: 140, borderWidth: 2, borderColor: '#2DD4BF', borderStyle: 'dashed', borderRadius: 16, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(45, 212, 191, 0.05)', overflow: 'hidden' },
  uploadedImage: { width: '100%', height: '100%' },
  privacyBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(251, 191, 36, 0.1)', padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(251, 191, 36, 0.3)' },
  privacyText: { flex: 1, fontSize: 11, color: '#FFF', lineHeight: 18, marginLeft: 8 },
  linkText: { color: '#FBBF24', fontWeight: '900', textDecorationLine: 'underline' },
  footer: { padding: 24, borderTopWidth: 1, borderTopColor: GLASS_BORDER },
  actionBtn: { borderRadius: 16, elevation: 4 },
  actionBtnLabel: { fontSize: 16, fontWeight: '900', letterSpacing: 1, color: '#0F172A' },
  loginLink: { marginTop: 20, alignItems: 'center' },
  loginLinkText: { fontSize: 14, color: 'rgba(255,255,255,0.7)', fontWeight: '600' },
  bloodTypeContainer: { flexDirection: 'row', paddingVertical: 5 },
  bloodChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.2)', marginRight: 10, borderWidth: 1, borderColor: GLASS_BORDER, justifyContent: 'center', alignItems: 'center', minWidth: 50 },
  bloodChipActive: { backgroundColor: 'rgba(45, 212, 191, 0.2)', borderColor: '#2DD4BF' },
  bloodText: { color: 'rgba(255,255,255,0.6)', fontWeight: '700', fontSize: 13 },
  bloodTextActive: { color: '#2DD4BF', fontWeight: '900' },
});
