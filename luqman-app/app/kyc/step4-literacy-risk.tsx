import { View, Text, TextInput, Pressable, StyleSheet, Alert, I18nManager } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useKyc } from '@/context/KycContext';
import { submitKyc } from '@/lib/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Step4() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const router = useRouter();
  const { kyc, update } = useKyc();

  const [riskLevel, setRiskLevel] = useState(kyc.riskLevel || '');
  const [literacyLevel, setLiteracyLevel] = useState(kyc.literacyLevel || '');

  const handleSubmit = async () => {
    const finalData = { ...kyc, riskLevel, literacyLevel };
    update({ riskLevel, literacyLevel });

    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      const result = await submitKyc(finalData, token);
      console.log('✅ KYC Submitted:', result);

      Alert.alert(t('submit'), '✅ KYC complete. Redirecting...');
      router.replace('/profile');
    } catch (err: any) {
      console.error('❌ Error submitting KYC:', err.message);
      Alert.alert('Error', err.message);
    }
  };

  return (
    <View style={[styles.container, isRTL && { direction: 'rtl' }]}>
      <Text style={[styles.title, isRTL && { textAlign: 'right' }]}>{t('kyc_title_step4')}</Text>

      <TextInput
        placeholder={t('risk_level')}
        value={riskLevel}
        onChangeText={setRiskLevel}
        style={styles.input}
        placeholderTextColor="#999"
      />

      <TextInput
        placeholder={t('financial_literacy')}
        value={literacyLevel}
        onChangeText={setLiteracyLevel}
        style={styles.input}
        placeholderTextColor="#999"
      />

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>{t('submit')}</Text>
      </Pressable>


    </View>
  );
}
const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      backgroundColor: '#f9f9f9',
      justifyContent: 'center',
    },
    title: {
      fontSize: 22,
      fontWeight: '700',
      color: '#734194',
      marginBottom: 20,
      textAlign: 'center',
    },
    input: {
      borderColor: '#ddd',
      borderWidth: 1,
      padding: 14,
      borderRadius: 10,
      marginBottom: 15,
      backgroundColor: '#fff',
      fontSize: 16,
      color: '#333',
    },
    button: {
      backgroundColor: '#6defd1',
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 20,
    },
    buttonText: {
      color: '#1a1a1a',
      fontWeight: '600',
      fontSize: 16,
    },
    backText: {
      marginTop: 16,
      textAlign: 'center',
      fontSize: 14,
      color: '#734194',
    },
  });
  