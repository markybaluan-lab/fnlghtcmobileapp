import { View } from 'react-native'
import { Button, Text } from 'react-native-paper'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

export default function Main() {
    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <View>
                    <Text>Sample</Text>
                    <Button mode='contained'>sample</Button>     
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}