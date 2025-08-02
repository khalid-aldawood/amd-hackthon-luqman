import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  I18nManager,
  TouchableOpacity,
  Modal,
  Dimensions,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUserGoals, GoalOut } from '@/lib/api';

export default function GoalPlanScreen() {
  const { t, i18n } = useTranslation();
  const [goals, setGoals] = useState<GoalOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGoal, setSelectedGoal] = useState<GoalOut | null>(null);

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (!token) throw new Error('User not authenticated');
        const userGoals = await getUserGoals(token);
        setGoals(userGoals);
      } catch (err: any) {
        console.error('Failed to fetch goals:', err.message);
        setGoals([
          {
            id: 1,
            goal_name: 'Buy a Home (Mockup data)',
            goal_name_ar: '(بيانات تجريبية) شراء منزل',
            strategy_type: 'Investment',
            timeline_months: 120,
            target_amount: 500000,
            recommended_monthly_amount: 4200,
            products: ['Alinma Real Estate Fund', 'SNB Capital Balanced Fund'],
            allocation: { equity: 60, fixed_income: 40 },
            ai_summary: 'Invest SAR 4,200/month for 10 years. Balance risk with 60% equity and 40% sukuk.',
            ai_summary_ar: 'استثمر 4,200 ريال شهريًا لمدة 10 سنوات. توازن المخاطر مع 60٪ أسهم و40٪ صكوك.',
          },
          {
            id: 2,
            goal_name: 'Buy Essentials (Mockup data)',
            goal_name_ar: '(بيانات تجريبية) شراء الضروريات',
            strategy_type: 'Budgeting',
            timeline_months: 6,
            target_amount: 6000,
            recommended_monthly_amount: 1000,
            products: [],
            allocation: null,
            ai_summary: 'Save SAR 1,000/month for 6 months to cover essential items.',
            ai_summary_ar: 'ادخر 1,000 ريال شهريًا لمدة 6 أشهر لتغطية الضروريات.',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchGoals();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#734194" />
        <Text style={styles.loadingText}>{t('loading_goals')}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>{t('your_financial_goals')}</Text>
        {goals.length === 0 ? (
          <Text style={styles.noGoalsText}>{t('no_goals')}</Text>
        ) : (
          goals.map((goal) => (
            <TouchableOpacity
              key={goal.id}
              style={styles.card}
              onPress={() => setSelectedGoal(goal)}
              activeOpacity={0.85}
            >
              <Text style={styles.goalTitle}>
                {i18n.language === 'ar' ? goal.goal_name_ar : goal.goal_name}
              </Text>
              <Text style={styles.strategyText}>
                {t('strategy')}: {goal.strategy_type}
              </Text>
              <Text style={styles.detail}>
                📆 {goal.timeline_months} {t('months')} — {t('target')}: SAR {goal.target_amount.toLocaleString()}
              </Text>
              <Text style={styles.detail}>
                💰 {t('monthly')}: SAR {goal.recommended_monthly_amount.toLocaleString()}
              </Text>
              <Text numberOfLines={2} style={styles.summaryText}>
                {i18n.language === 'ar' ? goal.ai_summary_ar : goal.ai_summary}
              </Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      <Modal visible={!!selectedGoal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedGoal && (
              <>
                <Text style={styles.modalTitle}>
                  {i18n.language === 'ar' ? selectedGoal.goal_name_ar : selectedGoal.goal_name}
                </Text>
                <Text style={styles.modalDetail}>{t('strategy')}: {selectedGoal.strategy_type}</Text>
                <Text style={styles.modalDetail}>
                  📆 {selectedGoal.timeline_months} {t('months')} — {t('target')}: SAR {selectedGoal.target_amount.toLocaleString()}
                </Text>
                <Text style={styles.modalDetail}>
                  💰 {t('monthly')}: SAR {selectedGoal.recommended_monthly_amount.toLocaleString()}
                </Text>
                {selectedGoal.allocation && (
                  <Text style={styles.modalDetail}>
                    📊 {t('allocation')}: {selectedGoal.allocation.equity}% {t('equity')} / {selectedGoal.allocation.fixed_income}% {t('sukuk')}
                  </Text>
                )}
                {selectedGoal.products?.length > 0 && (
                  <View style={styles.productsBox}>
                    <Text style={styles.productsTitle}>{t('recommended_products')}:</Text>
                    {selectedGoal.products.map((prod, idx) => (
                      <Text key={idx} style={styles.productItem}>• {prod}</Text>
                    ))}
                  </View>
                )}
                <Text style={styles.modalSummary}>
                  {i18n.language === 'ar' ? selectedGoal.ai_summary_ar : selectedGoal.ai_summary}
                </Text>
                <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedGoal(null)}>
                  <Text style={styles.closeText}>{t('close')}</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  scroll: { padding: 20, paddingBottom: 40 },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#734194',
    marginBottom: 20,
    textAlign: 'center',
  },
  noGoalsText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 30,
  },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 6,
    borderLeftColor: '#6defd1',
  },
  goalTitle: { fontSize: 20, fontWeight: '700', color: '#44180d', marginBottom: 8 },
  strategyText: { fontSize: 14, color: '#6C757D', marginBottom: 4 },
  detail: { fontSize: 14, color: '#333', marginBottom: 4 },
  summaryText: { marginTop: 8, color: '#555', fontStyle: 'italic' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 22,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  modalTitle: { fontSize: 22, fontWeight: '700', color: '#734194', marginBottom: 12 },
  modalDetail: { fontSize: 15, color: '#333', marginBottom: 4 },
  modalSummary: {
    fontSize: 14,
    color: '#555',
    marginTop: 12,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  productsBox: { marginTop: 10, marginBottom: 6 },
  productsTitle: { fontWeight: '600', color: '#444', marginBottom: 4 },
  productItem: { fontSize: 14, color: '#333' },
  closeButton: {
    marginTop: 20,
    backgroundColor: '#6defd1',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  closeText: { color: '#1a1a1a', fontWeight: '600', fontSize: 16 },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#444',
    textAlign: 'center',
  },
});
