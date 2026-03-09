import "react-native-get-random-values";
import "react-native-url-polyfill/auto";
import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { AuthProvider } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { useTheme } from "@/contexts/ThemeContext";

/**
 * Root layout – Expo Router standart strukturu.
 * Stack naviqasiyası həmişə mount qalır, "prevent remove context" xətası aradan qalxır.
 * index səhifəsi əsas giriş, (auth)/login giriş ekranı kimi işləyir.
 */
function RootLayoutContent() {
  const { isDark } = useTheme();

  return (
    <View className={isDark ? "dark" : ""} style={{ flex: 1 }}>
      <LanguageProvider>
        <AuthProvider>
          <StatusBar style="auto" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="profile-select" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="hackathon" />
            <Stack.Screen name="team" />
            <Stack.Screen name="startup" />
            <Stack.Screen name="admin" />
          </Stack>
        </AuthProvider>
      </LanguageProvider>
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootLayoutContent />
    </ThemeProvider>
  );
}
