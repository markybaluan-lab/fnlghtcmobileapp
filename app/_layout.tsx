import { Stack } from 'expo-router';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <PaperProvider>
                <Stack screenOptions={{ 
                    headerShown: false,
                    contentStyle: { backgroundColor: '#000' }
                }}>
                    <Stack.Screen name="index" options={{ headerShown: false }} />
                    <Stack.Screen name="auth" options={{ headerShown: false }} />
                    <Stack.Screen name="main" options={{ headerShown: false }} />
                </Stack>
            </PaperProvider>
        </SafeAreaProvider>
    );
}