import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    try {
      router.navigate('/otp/otp');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Image
            style={styles.logo}
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          />
          <Text style={styles.headerTitle}>Sign Up to H.A.I</Text>
          <Text style={styles.headerSubtitle}>
            Welcome! Please login to continue.
          </Text>
        </View>

        <View style={styles.form}>
          <TextInput
            label="Username or E-mail"
            value={email}
            onChangeText={setEmail}
            left={<TextInput.Icon icon="account" />}
            style={styles.input}
            mode="outlined"
            contentStyle={{ padding: 10 }}
            autoCapitalize="none"
            autoCorrect={false}
            theme={{ colors: { primary: '#1976d2' } }}
          />
          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            left={<TextInput.Icon icon="lock" />}
            secureTextEntry={!showPassword}
            right={
              <TextInput.Icon
                icon={showPassword ? "eye-off" : "eye"}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
            style={styles.input}
            mode="outlined"
            contentStyle={{ padding: 10 }}
            theme={{ colors: { primary: '#1976d2' } }}
          />
          <TouchableOpacity style={styles.forgotContainer}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
          <Button
            icon="login"
            mode="contained"
            style={styles.loginButton}
            onPress={handleSubmit}
            contentStyle={{ height: 50 }}
            labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
          >
            Login
          </Button>
        </View>

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.socialContainer}>
          <Button
            icon="facebook"
            mode="contained"
            style={[styles.socialButton, { backgroundColor: '#1877f2' }]}
            labelStyle={[styles.socialLabel, { color: '#fff' }]}
            onPress={() => {}}
          >
            Facebook
          </Button>
          <Button
            icon="google"
            mode="contained"
            style={[styles.socialButton, { backgroundColor: '#fff', borderColor: '#e0e0e0', borderWidth: 1 }]}
            labelStyle={[styles.socialLabel, { color: '#333' }]}
            onPress={() => {}}
          >
            Google
          </Button>
          <Button
            icon="cellphone-text"
            mode="contained"
            style={[styles.socialButton, { backgroundColor: '#1976d2' }]}
            labelStyle={[styles.socialLabel, { color: '#fff' }]}
            onPress={() => {}}
          >
            CP No.
          </Button>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f8fa',
    justifyContent: 'flex-start',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  header: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 8,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#1976d2',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976d2',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 2,
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 8,
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 16,
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    fontSize: 16,
  },
  forgotContainer: {
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  forgotText: {
    color: '#1976d2',
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    marginTop: 8,
    borderRadius: 8,
    backgroundColor: '#1976d2',
    elevation: 2,
    shadowColor: '#1976d2',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    justifyContent: 'center',
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 8,
  },
  dividerText: {
    fontSize: 14,
    color: '#888',
    fontWeight: '500',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    marginTop: 8,
  },
  socialButton: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 8,
    elevation: 1,
    height: 48,
    justifyContent: 'center',
  },
  socialLabel: {
    fontSize: 15,
    fontWeight: 'bold',
  },
});
