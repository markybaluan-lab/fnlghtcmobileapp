import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, TextInput } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function PinCode() {
  const [pin, setPin] = useState(["", "", "", ""]);
  const inputs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const router = useRouter();

  const handleChange = (text: string, idx: number) => {
    if (text.length > 1) text = text.slice(-1);
    const newPin = [...pin];
    newPin[idx] = text;
    setPin(newPin);

    if (text && idx < 3) {
      // @ts-ignore
      inputs[idx + 1].current?.focus();
    }
  };

  const handleKeyPress = (e: any, idx: number) => {
    if (e.nativeEvent.key === 'Backspace' && !pin[idx] && idx > 0) {
      // @ts-ignore
      inputs[idx - 1].current?.focus();
    }
  };

  const handleSubmit = async () => {
    try {
      const pinCode = pin.join('');
      console.log(`PIN Code ${pinCode} submit button was clicked`);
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
            <Text style={styles.title}>Enter OTP Code</Text>
            <Text style={styles.subtitle}>Enter your 4-digit PIN to continue</Text>
            <View style={styles.pinRow}>
              {pin.map((value, idx) => (
                <TextInput
                  key={idx}
                  ref={inputs[idx]}
                  value={value}
                  onChangeText={text => handleChange(text, idx)}
                  onKeyPress={e => handleKeyPress(e, idx)}
                  mode='outlined'
                  style={styles.pinInput}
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
                  secureTextEntry
                />
              ))}
            </View>
            <Button
              icon='send-variant'
              mode='contained'
              style={styles.button}
              onPress={handleSubmit}
              disabled={pin.some(char => char === "")}
              labelStyle={{ fontSize: 16 }}
            >
              Submit
            </Button>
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
  pinRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30
  },
  pinInput: {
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
