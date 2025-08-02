import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../lib/i18n';

import { useColorScheme } from '@/hooks/useColorScheme';
import { useTranslation } from 'react-i18next';
import { I18nManager, Pressable, Text } from 'react-native';
import { KycProvider } from '@/context/KycContext';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { i18n } = useTranslation();

  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) return null;

  const switchLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    I18nManager.forceRTL(newLang === 'ar');
  };

  const headerLanguageButton = (
    <Pressable onPress={switchLanguage} style={{ paddingHorizontal: 15 }}>
      <Text style={{ fontSize: 14, color: '#007bff' }}>
        {i18n.language === 'ar' ? 'English' : 'العربية'}
      </Text>
    </Pressable>
  );

  return (
    <KycProvider>
      <ThemeProvider value={colorScheme === 'light' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" options={{ title: 'Oops!' }} />

          <Stack.Screen
            name="signup"
            options={{
              title: 'Sign Up',
              headerRight: () => headerLanguageButton,
            }}
          />
          <Stack.Screen
            name="kyc"
            options={{headerShown: false}}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </KycProvider>
  );
}
