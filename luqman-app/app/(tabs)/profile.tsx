import { useEffect, useState } from 'react';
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
import { loginUser } from '@/lib/api';
import { LinearGradient } from 'expo-linear-gradient';

export default function Login() {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loggedInEmail, setLoggedInEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const checkLogin = async () => {
    const token = await AsyncStorage.getItem('token');
    const savedEmail = await AsyncStorage.getItem('email');
    if (token && savedEmail) {
      setLoggedInEmail(savedEmail);
    }
  };

  const handleLogin = async () => {
    if (loading) return;

    setLoading(true);
    try {
      const token = await loginUser(email, password);
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('email', email);
      setLoggedInEmail(email);
      Alert.alert(t('login_success'));
      //router.replace('/');
    } catch (err: any) {
      Alert.alert(t('login_failed'), err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('email');
    setLoggedInEmail(null);
    setEmail('');
    setPassword('');
  };

  const switchLanguage = () => {
    const newLang = isRTL ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    I18nManager.forceRTL(newLang === 'ar');
  };

  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <LinearGradient colors={['#f9f9f9', '#f2eafa']} style={styles.container}>
      <View style={[styles.card, isRTL && { direction: 'rtl' }]}>
        <Text style={[styles.title, { textAlign: 'center' }]}>
          {t('login_title')}
        </Text>

        {loggedInEmail ? (
          <>
            <Text style={{ fontSize: 16, textAlign: 'center', marginBottom: 20 }}>
              {t('logged_in_as')} {loggedInEmail}
            </Text>
            <TouchableOpacity style={styles.button} onPress={handleLogout}>
              <Text style={styles.buttonText}>{t('sign_out') || 'Sign Out'}</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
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

            <TouchableOpacity
              style={[styles.button, loading && { opacity: 0.6 }]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#1a1a1a" />
              ) : (
                <Text style={styles.buttonText}>{t('login')}</Text>
              )}
            </TouchableOpacity>

            <Text
              style={[styles.link, { textAlign: 'center' }]}
              onPress={() => router.push('/signup')}
            >
              {t('dont_have_account')}
            </Text>
          </>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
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
