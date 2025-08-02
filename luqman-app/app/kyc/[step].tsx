// app/kyc/[step].tsx
import { useLocalSearchParams } from 'expo-router';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

const stepTitles: Record<string, { en: string; ar: string }> = {
  step1: { en: 'Personal Info', ar: 'المعلومات الشخصية' },
  step2: { en: 'Financial Info', ar: 'المعلومات المالية' },
  step3: { en: 'Expenses & Liabilities', ar: 'النفقات والالتزامات' },
  step4: { en: 'Goals & Risk', ar: 'الأهداف والمخاطر' },
};

export default function KycStepScreen() {
  const { step } = useLocalSearchParams<{ step: string }>();
  const { i18n } = useTranslation();
  const title = stepTitles[step || '']?.[i18n.language] ?? 'KYC';

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20 }}>{title}</Text>
    </View>
  );
}

// 👇 Add this export to control the title at the layout level
export const unstable_settings = {
  initialRouteName: '[step]',
};

KycStepScreen.options = ({ params, router }) => {
  const lang = I18nManager.isRTL ? 'ar' : 'en';
  const step = params?.step;
  const title =
    stepTitles[step]?.[lang] ?? (lang === 'ar' ? 'اعرف عميلك' : 'KYC');
  return {
    title,
  };
};
