import axios from "axios";
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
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
      
      //sample update 05/27/25 4:40
      // sample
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
        {/* <View style={styles.view_login_main}> */}
            <View style={styles.view_login_header} >
              
                           
            </View>
            <View style={styles.view_login_body}>
              <View style={styles.view_title}>
                <Image style={styles.image} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />
                <Text style={styles.text}>IPCU SAFETY MONITOR</Text>
              </View>
              <View style={styles.view_textbox_group}>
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
                  style={styles.button}
                  onPress={handleSubmit}
                >Login</Button>
              </View>
              

            </View>
            <View style={styles.view_login_main}>

            </View>
        {/* </View> */}
        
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
    width: 80,
    height: 80,
    margin: 10,
    alignSelf: 'center'
  },
  text: {
    margin: 10,
    alignSelf: 'center',
    fontSize: 25
  },
  button: {
    width: '50%',
    margin: 10,
    alignSelf: 'center'
  },
  view_login_header: {
    backgroundColor: 'red',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-end'
  },
  view_login_main: {
    flex: 2,
    backgroundColor:'darkorange'

  },
  view_login_body: {
    flex: 3,
    flexDirection: 'column',
    justifyContent: 'center'
    
  },
  view_title: {
    backgroundColor: 'green',
    height: '40%',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center'
  },
  view_textbox_group: {
    backgroundColor: 'pink',
    height: '60%'
  }
});
