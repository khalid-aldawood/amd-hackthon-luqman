import { I18nManager, StyleSheet, View, Text, Pressable, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const isRTL = i18n.language === 'ar';

  const switchLanguage = () => {
    const newLang = isRTL ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    I18nManager.forceRTL(newLang === 'ar');
  };

  useEffect(() => {
    // Optional: you can force reload or re-render if needed on language change
  }, [i18n.language]);

  return (
    <LinearGradient
      colors={['#6defd1', '#734194']}
      style={styles.background}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <View style={styles.logoPlaceholder}>
            <Text style={styles.logoText}>{isRTL ? 'لقمان' : 'Luqman'}</Text>
          </View>
        </View>

        <Text style={styles.tagline}>{t('landing_tagline')}</Text>
        <Text style={styles.description}>{t('landing_description')}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('about_app')}</Text>
          <Text style={styles.sectionContent}>{t('about_app_description')}</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => router.push('/profile')}>
          <Text style={styles.buttonText}>{t('get_started')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoPlaceholder: {
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  logoText: {
    fontSize: 24,
    color: '#734194',
    fontWeight: 'bold',
    fontFamily: 'Inter',
  },
  langToggle: {
    fontSize: 14,
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  tagline: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 40,
    textAlign: 'center',
    fontFamily: 'Inter',
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
    color: '#f9f9f9',
    marginTop: 16,
    textAlign: 'center',
    fontFamily: 'Inter',
  },
  section: {
    marginTop: 32,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f9f9f9',
    marginBottom: 8,
    fontFamily: 'Inter',
  },
  sectionContent: {
    fontSize: 15,
    color: '#f9f9f9',
    lineHeight: 24,
    fontFamily: 'Inter',
  },
  button: {
    backgroundColor: '#f9f9f9',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 40,
    alignItems: 'center',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    width: '80%',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#734194',
    fontFamily: 'Inter',
  },
});
