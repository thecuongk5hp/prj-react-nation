import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

function RootLayoutNav() {
    const { isAuthenticated, isLoading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === "(auth)";
        const inTabsGroup = segments[0] === "(tabs)";

        if (!isAuthenticated && !inAuthGroup) {
            // Chưa đăng nhập -> điều hướng đến trang đăng ký
            router.replace("/(auth)/register");
        } else if (isAuthenticated && inAuthGroup) {
            // Đã đăng nhập nhưng đang ở auth -> điều hướng đến trang tin nhắn
            router.replace("/(tabs)/messages");
        } else if (isAuthenticated && !inTabsGroup && !inAuthGroup) {
            // Đã đăng nhập và không ở trong tabs hoặc auth -> điều hướng đến trang tin nhắn
            router.replace("/(tabs)/messages");
        }
    }, [isAuthenticated, isLoading, segments]);

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <AuthProvider>
            <RootLayoutNav />
        </AuthProvider>
    );
}

