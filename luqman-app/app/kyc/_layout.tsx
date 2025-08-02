// app/kyc/_layout.tsx
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { I18nManager, Pressable, Text } from 'react-native';

export default function KycLayout() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const switchLanguage = () => {
    const newLang = isRTL ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    I18nManager.forceRTL(newLang === 'ar');
  };

  const stepTitles: Record<string, { en: string; ar: string }> = {
    step1: { en: 'Personal Information', ar: 'المعلومات الشخصية' },
    step2: { en: 'Expenses & Liabilities', ar: 'النفقات والالتزامات' },
    step3: { en: 'Goals', ar: 'الأهداف' },
    step4: { en: 'Financial Information', ar: 'المعلومات المالية' }, 
  };

  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerStyle: {
          backgroundColor: '#f2eafa',
          borderBottomColor: '#e0d6f5',
          borderBottomWidth: 1,
        },
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
          color: '#734194',
        },
        headerRight: () => (
          <Pressable onPress={switchLanguage} style={{ paddingHorizontal: 15 }}>
            <Text style={{ fontSize: 14, color: '#007bff' }}>
              {isRTL ? 'English' : 'العربية'}
            </Text>
          </Pressable>
        ),
      }}
    >
      <Stack.Screen name="step1-personal" options={{ title: isRTL ? stepTitles.step1.ar : stepTitles.step1.en }} />
      <Stack.Screen name="step2-income-expenses" options={{ title: isRTL ? stepTitles.step2.ar : stepTitles.step2.en }} />
      <Stack.Screen name="step3-goals" options={{ title: isRTL ? stepTitles.step3.ar : stepTitles.step3.en }} />
      <Stack.Screen name="step4-literacy-risk" options={{ title: isRTL ? stepTitles.step4.ar : stepTitles.step4.en }} />
    </Stack>
  );
}
