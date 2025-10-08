import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, TextInput } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function Otp() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const router = useRouter();

  const handleChange = (text: string, idx: number) => {
    if (text.length > 1) text = text.slice(-1);
    const newOtp = [...otp];
    newOtp[idx] = text;
    setOtp(newOtp);

    if (text && idx < 3) {
      // @ts-ignore
      inputs[idx + 1].current?.focus();
    }
  };

  const handleKeyPress = (e: any, idx: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[idx] && idx > 0) {
      // @ts-ignore
      inputs[idx - 1].current?.focus();
    }
  };

  const handleSubmit = async () => {
    try {
      const onetimepin = otp.join('');
      console.log(`otp ${onetimepin} submit button was clicked`);
      router.navigate("/main/mainpage");
    } catch (error) {
      console.log(error);
      console.log(error); 
      
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Card style={styles.card} elevation={4}>
          <Card.Content>
            <Text style={styles.title}>Enter OTP</Text>
            <Text style={styles.subtitle}>We sent a code to your phone</Text>
            <View style={styles.otpRow}>
              {otp.map((value, idx) => (
                <TextInput
                  key={idx}
                  ref={inputs[idx]}
                  value={value}
                  onChangeText={text => handleChange(text, idx)}
                  onKeyPress={e => handleKeyPress(e, idx)}
                  mode='outlined'
                  style={styles.otpInput}
                  contentStyle={{ textAlign: 'center' }}
                  maxLength={1}
                  keyboardType="number-pad"
                  autoFocus={idx === 0}
                  theme={{
                    colors: {
                      primary: '#1976D2',
                      background: '#fff',
                      text: '#222'
                    }
                  }}
                />
              ))}
            </View>
            <Button
              icon='send-variant'
              mode='contained'
              style={styles.button}
              onPress={handleSubmit}
              disabled={otp.some(char => char === "")}
              labelStyle={{ fontSize: 16 }}
            >
              Submit
            </Button>
            <Text style={styles.resendText}>Didn't receive code? <Text style={styles.resendLink}>Resend</Text></Text>
          </Card.Content>
        </Card>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    width: '90%',
    paddingVertical: 30,
    borderRadius: 16,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1976D2',
    textAlign: 'center',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30
  },
  otpInput: {
    width: 55,
    marginHorizontal: 8,
    fontSize: 28,
    height: 65,
    textAlign: 'center',
    backgroundColor: '#F0F4FA'
  },
  button: {
    width: '100%',
    marginTop: 10,
    borderRadius: 8,
    backgroundColor: '#1976D2'
  },
  resendText: {
    textAlign: 'center',
    marginTop: 18,
    color: '#888'
  },
  resendLink: {
    color: '#1976D2',
    fontWeight: 'bold'
  }
});
