import axios from "axios";
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


export default function HomeScreen() {
  const[email, setEmail] = useState("");
  const [password, setPassword] = useState("")

  const axios2 = axios
  const router = useRouter()
  const handleSubmit = async () => {
    try {
      console.log(`${email} and ${password}`);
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
            style={{
             flex: 1, 
             flexDirection: 'column', 
             justifyContent: 'space-around'
             }}>
        
            <View style={styles.view_login_header}>
                
                {/* <Image style={styles.image}
                source={{  uri: 'https://reactnative.dev/img/tiny_logo.png' }}/>
                
                <Text style={styles.title}>H.A.I</Text>

                <TextInput
                  label="Username, E-mail"
                  value={email}
                  onChangeText={email => setEmail(email)} 
                  left={<TextInput.Icon icon="account"/>}           
                  style={{
                    marginHorizontal: 40,
                    // marginVertical: 90,
                    margin: 10,
                    width: 290,
                    height: 50,
                    borderRadius: 90,
                   
                  }}
                  mode='outlined'
                  contentStyle={{
                      padding: 10,         
                  }}

                />
                
                  <TextInput
                    label="Password"
                    value={password}
                    onChangeText={password => setPassword(password)}
                    left={<TextInput.Icon icon="lock"/>}
                    secureTextEntry
                    right={<TextInput.Icon icon="eye"/>}


                    style={{
                      marginHorizontal: 40,
                      // marginVertical: 110,
                        margin: 10,
                        width: 290,
                        height: 50,
                        // borderRadius: 110,
                        
                  }}
                  mode='outlined'
                  contentStyle={{
                    padding: 10
                  }}
                /> */}

                {/* <Button 
                    icon='login' 
                    mode='contained'
                    style={{
                      width: 180,
                      // margin: 40,
                      alignSelf: 'center'
                    }}
                    onPress={handleSubmit}
                >
                  
                  Login
                </Button> */}
            </View>

            <View style={styles.view_login_body}>
              <View style={styles.view_title}>
                <Image style={styles.image}
                source={{  uri: 'https://reactnative.dev/img/tiny_logo.png' }}/>
                <Text style={styles.title}>Sign Up to</Text>
                <Text style={styles.title}> H.A.I</Text>
              </View>
              <View style={styles.view_textbox_group}>
                <TextInput
                  label="Username, E-mail"
                  value={email}
                  onChangeText={email => setEmail(email)} 
                  left={<TextInput.Icon icon="account"/>}           
                  style={{
                    marginHorizontal: 40,
                    // marginVertical: 90,
                    margin: 10,
                    width: 290,
                    height: 50,
                    borderRadius: 90,
                   
                  }}
                  mode='outlined'
                  contentStyle={{
                      padding: 10,         
                  }}

                />
                <TextInput
                    label="Password"
                    value={password}
                    onChangeText={password => setPassword(password)}
                    left={<TextInput.Icon icon="lock"/>}
                    secureTextEntry
                    right={<TextInput.Icon icon="eye"/>}


                    style={{
                      marginHorizontal: 40,
                      // marginVertical: 110,
                        margin: 10,
                        width: 290,
                        height: 50,
                        // borderRadius: 110,
                        
                  }}
                  mode='outlined'
                  contentStyle={{
                    padding: 10
                  }}
                />
                <Button 
                    icon='login' 
                    mode='contained'
                    style={{
                      width: 180,
                      // margin: 40,
                      alignSelf: 'center'
                    }}
                    onPress={handleSubmit}
                >
                  
                  Login
                </Button> 
              </View>
            </View>
                   
            <View style={styles.view_login_main}>
              <View style={styles.view_signup_icon}>
                 <Button 
                    icon='facebook' 
                    mode='text'
                    style={{
                      width: 100,
                      // margin: 40,
                      // alignSelf: 'baseline'
                    }}
                    // onPress={handleSubmit}
                    >Facebook</Button>
                    <Button
                    icon='google'
                    mode='text'
                    style={{
                      width: 100,
                      
                    }}>
                      Google
                    </Button>

                    <Button
                    icon='cellphone-text'
                    mode='text'
                    style={{
                      width: 100,
                      
                    }}>
                      CP No.
                    </Button>   
              </View>
                
            </View>         

        
        </SafeAreaView>
      </SafeAreaProvider>
        
  )
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    // gap: 1,
    justifyContent: 'center'
  },
  stepContainer: {
    gap: 1,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  const: {
    // flex: 1,
    alignItems: 'center',
    // justifyContent: 'center'
  },
  image: {
    
    width: 90,
    height: 90,
    margin: 10,
    alignSelf: 'center'
  },
  title: {
    fontSize: 35,
    fontStyle: 'italic',
    color: '"1e1e1e',
    fontWeight: '700',
    marginBottom: 1,
    textAlign: 'center'
    
    
  },
  view_login_header: {
    // backgroundColor: 'red',
    flex: 1,

  },
  view_login_main: {
    // backgroundColor: 'darkorange',
    flex: 2,

  },
  view_login_body: {
    // backgroundColor: 'blue',
    flex: 5,
    
  },
  view_title: {
    // backgroundColor: 'green',
    height: '40%',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',

  },
  view_textbox_group: {
    // backgroundColor: 'pink',
    height: '60%',
  },
  view_signup_icon: {
    // height: '100%',
    // flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    

  },
  
});