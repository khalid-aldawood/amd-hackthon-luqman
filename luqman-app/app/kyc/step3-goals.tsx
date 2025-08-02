import { View, Text, Pressable, StyleSheet, ScrollView, I18nManager, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useKyc } from '@/context/KycContext';

const shortTermOptions = [
    'goal_emergency',
    'goal_essentials',
    'goal_debt',
    'goal_travel',
    'goal_wedding',
    'goal_tuition',
];

const longTermOptions = [
    'goal_retirement',
    'goal_home',
    'goal_capital',
    'goal_kids_edu',
    'goal_business',
    'goal_wealth',
];

export default function Step3() {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';
    const router = useRouter();
    const { update, kyc } = useKyc();

    const [shortGoals, setShortGoals] = useState<string[]>(kyc.shortGoals || []);
    const [longGoals, setLongGoals] = useState<string[]>(kyc.longGoals || []);

    const toggle = (item: string, list: string[], setList: (v: string[]) => void) => {
        if (list.includes(item)) {
            setList(list.filter(i => i !== item));
        } else {
            setList([...list, item]);
        }
    };

    return (
        <ScrollView contentContainerStyle={[styles.container, isRTL && { direction: 'rtl' }]}>


            <Text style={[styles.title, isRTL && { textAlign: 'right' }]}>{t('kyc_title_step3')}</Text>

            <Text style={[styles.subtitle, isRTL && { textAlign: 'right' }]}>{t('short_term_goal')}</Text>
            {shortTermOptions.map((key) => (
                <Pressable
                    key={key}
                    onPress={() => toggle(key, shortGoals, setShortGoals)}
                    style={[styles.option, shortGoals.includes(key) && styles.selected]}>
                    <Text style={[styles.optionText, isRTL && { textAlign: 'right' }]}>{t(key)}</Text>
                </Pressable>
            ))}

            <Text style={[styles.subtitle, isRTL && { textAlign: 'right' }]}>{t('long_term_goal')}</Text>
            {longTermOptions.map((key) => (
                <Pressable
                    key={key}
                    onPress={() => toggle(key, longGoals, setLongGoals)}
                    style={[styles.option, longGoals.includes(key) && styles.selected]}>
                    <Text style={[styles.optionText, isRTL && { textAlign: 'right' }]}>{t(key)}</Text>
                </Pressable>
            ))}

            <Pressable
                style={styles.button}
                onPress={() => {
                    update({ shortGoals, longGoals });
                    router.push('/kyc/step4-literacy-risk');
                }}
            >
                <Text style={styles.buttonText}>{t('next')}</Text>
            </Pressable>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        padding: 24,
        backgroundColor: '#f9f9f9',
        flexGrow: 1,
    },
    back: {
        fontSize: 16,
        color: '#734194',
        marginBottom: 10,
        fontWeight: '500',
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#734194',
        marginBottom: 20,
    },
    subtitle: {
        fontSize: 18,
        color: '#1a1a1a',
        fontWeight: '600',
        marginBottom: 10,
        marginTop: 10,
    },
    option: {
        backgroundColor: '#fff',
        borderColor: '#ddd',
        borderWidth: 1,
        padding: 14,
        borderRadius: 12,
        marginBottom: 10,
    },
    selected: {
        backgroundColor: '#e6f9f5',
        borderColor: '#6defd1',
    },
    optionText: {
        fontSize: 16,
        color: '#1a1a1a',
    },
    button: {
        backgroundColor: '#6defd1',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 24,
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
