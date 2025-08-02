import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  I18nManager,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import { registerUser } from '../lib/api';
import { LinearGradient } from 'expo-linear-gradient';

export default function SignUp() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (password !== confirmPassword) {
      Alert.alert(t('password_mismatch'));
      return;
    }

    setLoading(true);
    try {
      const token = await registerUser(email, password);
      await AsyncStorage.setItem('token', token);
      Alert.alert(t('signup_success'));
      router.replace('/kyc/step1-personal');
    } catch (err: any) {
      const detail = err?.response?.data?.detail;

      if (Array.isArray(detail)) {
        const messages = detail.map((d: any) => d.msg || d.message).join('\n');
        Alert.alert(t('signup_failed'), messages);
      } else if (typeof detail === 'string') {
        Alert.alert(t('signup_failed'), detail);
      } else {
        Alert.alert(t('signup_failed'), err.message || t('unknown_error'));
      }
    } finally {
      setLoading(false);
    }
  };

  const switchLanguage = () => {
    const newLang = isRTL ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    I18nManager.forceRTL(newLang === 'ar');
  };

  return (
    <LinearGradient colors={['#f9f9f9', '#f2eafa']} style={styles.container}>
      <View style={[styles.card, isRTL && { direction: 'rtl' }]}>
        <Text style={[styles.title, { textAlign: 'center' }]}>
          {t('signup_title')}
        </Text>

        <TextInput
          style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
          placeholder={t('email')}
          placeholderTextColor="#999"
          onChangeText={setEmail}
          value={email}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
          placeholder={t('password')}
          placeholderTextColor="#999"
          secureTextEntry
          onChangeText={setPassword}
          value={password}
        />
        <TextInput
          style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
          placeholder={t('confirm_password')}
          placeholderTextColor="#999"
          secureTextEntry
          onChangeText={setConfirmPassword}
          value={confirmPassword}
        />

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleSignUp}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#1a1a1a" />
          ) : (
            <Text style={styles.buttonText}>{t('signup')}</Text>
          )}
        </TouchableOpacity>

        <Text
          style={[styles.link, { textAlign: 'center' }]}
          onPress={() => router.push('/login')}
        >
          {t('already_have_account')}
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  card: {
    marginHorizontal: 24,
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#734194',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: Platform.OS === 'ios' ? 0.1 : 0.3,
    shadowRadius: 6,
  },
  title: {
    fontSize: 24,
    color: '#734194',
    fontWeight: '700',
    marginBottom: 20,
  },
  input: {
    borderColor: '#ddd',
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#6defd1',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#1a1a1a',
    fontWeight: '600',
    fontSize: 16,
  },
  link: {
    marginTop: 15,
    fontSize: 14,
    color: '#734194',
  },
});
