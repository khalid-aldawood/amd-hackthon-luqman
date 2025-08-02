import { View, Text, TextInput, TouchableOpacity, StyleSheet, I18nManager } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useKyc } from '@/context/KycContext';
import { useState } from 'react';

export default function Step2() {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';
    const router = useRouter();
    const { update, kyc } = useKyc();

    const [income, setIncome] = useState(kyc.income || '');
    const [expenses, setExpenses] = useState(kyc.expenses || '');

    const handleNext = () => {
        update({ income, expenses });
        router.push('/kyc/step3-goals');
    };

    return (
        <View style={[styles.container, isRTL && { direction: 'rtl' }]}>



            <Text style={[styles.title, isRTL && { textAlign: 'right' }]}>{t('kyc_title_step2')}</Text>

            <TextInput
                style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
                placeholder={t('monthly_income')}
                placeholderTextColor="#999"
                value={income}
                onChangeText={setIncome}
                keyboardType="numeric"
            />

            <TextInput
                style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
                placeholder={t('monthly_expenses')}
                placeholderTextColor="#999"
                value={expenses}
                onChangeText={setExpenses}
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
    back: {
        fontSize: 16,
        color: '#734194',
        marginBottom: 12,
        fontWeight: '500',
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

    backButton: {
        alignSelf: 'flex-start',
        paddingVertical: 8,
        paddingHorizontal: 14,
        backgroundColor: '#f2eafa',
        borderRadius: 20,
        marginBottom: 20,
        shadowColor: '#734194',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },

    backText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#734194',
    },
});
