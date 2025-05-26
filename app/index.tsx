import axios from "axios";
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const axios2 = axios
  const router = useRouter()
  const handleSubmit = async () => {
    try {
      console.log(`${username} and ${password}`);
      // router.navigate('/otp')
      // router sample
      
      router.navigate('/otp/otp')
    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView 
        style={styles.container}
      >
        <View  >
          <Text style={styles.text}>IPCU SAFETY MONITOR</Text>
          <Image style={styles.image} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />         
          <TextInput 
            label="Email or Username"
            value={username}
            onChangeText={username => setUsername(username)}
            mode='outlined'
            style={{
              margin: 10
            }}
            contentStyle={{
              padding: 10
            }}
          />
          <TextInput 
            label="Password"
            value={password}
            onChangeText={password => setPassword(password)}
            secureTextEntry
            right={<TextInput.Icon icon="eye"/>}
            mode='outlined'
            style={{
              margin: 10
            }}
            contentStyle={{
              padding: 10
            }}
          />
            <Button
              icon='login'
              mode='contained'

              style={{
                width: 200,
                margin: 10
              }}
              onPress={handleSubmit}
            >Login</Button>
          
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
   
  );
}


const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  contentView: {
    // flex: 1,
    // // flexDirection: 'column',
    // justifyContent: 'flex-end',
    // // alignItems: 'center'

  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginVertical: 20
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  image: {
    width: 100,
    height: 100,
    margin: 10,
    alignSelf: 'center'
  },
  text: {
    margin: 10,
    backgroundColor: '#fff',
    alignSelf: 'center'
  }


});
