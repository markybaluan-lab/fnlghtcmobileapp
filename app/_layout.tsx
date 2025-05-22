import { Stack } from 'expo-router';

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Login', headerShown: false }} />
            <Stack.Screen name="otp" options={{ title: 'One Time PIN', headerShown: false }} />
            <Stack.Screen name="mainpage" options={{ title: 'Main' }} />
        </Stack>
    )
}