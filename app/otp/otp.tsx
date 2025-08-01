import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function Otp() {
  const [onetimepin, setOnetimepin] = useState("")

  // test
  const router = useRouter()
  const handleSubmit = async () => {
    try {
      console.log(`otp ${onetimepin} submit button was clicked`);
      router.navigate("/main/mainpage")
    } catch (error) {
      console.log(error); 
      
    }
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={{  }} >         
          <TextInput 
            label="Enter One Time PIN"
            value={onetimepin}
            onChangeText={onetimepin => setOnetimepin(onetimepin)}
            mode='outlined'
            autoFocus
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
              icon='send-variant'
              mode='contained'

              style={{
                width: 200,
                margin: 10
              }}
              onPress={handleSubmit}
            >Submit</Button>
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
