import axios from "axios";
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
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

      
      router.navigate('/otp/otp')
    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView 
        // style={{ flex: 1, flexDirection: 'column', justifyContent: 'center'}}
        style={styles.container}
      >
        <View style={{  }} >         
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
          {/* <View 
            style={{ flex: 1, flexDirection: 'row', alignItems:'center' }}
            > */}
            <Button
              icon='login'
              mode='contained'

              style={{
                width: 200,
                margin: 10
              }}
              onPress={handleSubmit}
            >Login</Button>
          {/* </View> */}
          
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
   
  );
}

// const CustomTitle = () => {
//   return (
//     <View style={{ flexDirection: 'column' }}>

//     </View>
//   )
// }

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // gap: 8,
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
    justifyContent: 'center'
  }
});
