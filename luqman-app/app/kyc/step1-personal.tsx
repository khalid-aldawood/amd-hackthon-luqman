import { View, Text, TextInput, TouchableOpacity, StyleSheet, I18nManager } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useKyc } from '@/context/KycContext';
import { useState } from 'react';

export default function Step1() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const router = useRouter();
  const { update, kyc } = useKyc();

  const [fullName, setFullName] = useState(kyc.fullName || '');
  const [dob, setDob] = useState(kyc.dob || '');
  const [maritalStatus, setMaritalStatus] = useState(kyc.maritalStatus || '');
  const [dependents, setDependents] = useState(kyc.dependents || '');

  const handleNext = () => {
    update({ fullName, dob, maritalStatus, dependents });
    router.push('/kyc/step2-income-expenses');
  };

  return (
    <View style={[styles.container, isRTL && { direction: 'rtl' }]}>
      <Text style={[styles.title, isRTL && { textAlign: 'right' }]}>
        {t('kyc_title_step1')}
      </Text>

      <TextInput
        style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
        placeholder={t('full_name')}
        placeholderTextColor="#999"
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
        placeholder={t('dob')}
        placeholderTextColor="#999"
        value={dob}
        onChangeText={setDob}
      />
      <TextInput
        style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
        placeholder={t('marital_status')}
        placeholderTextColor="#999"
        value={maritalStatus}
        onChangeText={setMaritalStatus}
      />
      <TextInput
        style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
        placeholder={t('dependents')}
        placeholderTextColor="#999"
        value={dependents}
        onChangeText={setDependents}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>{t('next')}</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      justifyContent: 'center',
      backgroundColor: '#f9f9f9',
    },
    title: {
      fontSize: 22,
      fontWeight: '700',
      color: '#734194',
      marginBottom: 20,
    },
    input: {
      backgroundColor: '#fff',
      borderColor: '#ddd',
      borderWidth: 1,
      borderRadius: 12,
      padding: 14,
      marginBottom: 15,
      fontSize: 16,
      color: '#333',
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    button: {
      backgroundColor: '#6defd1',
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 10,
    },
    buttonText: {
      color: '#1a1a1a',
      fontSize: 16,
      fontWeight: '600',
    },
  });
  