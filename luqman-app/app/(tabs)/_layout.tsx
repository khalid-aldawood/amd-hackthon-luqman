import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, Pressable, Text, I18nManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // ✅ Import Ionicons

import { HapticTab } from '@/components/HapticTab';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const switchLanguage = () => {
    const newLang = isRTL ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    I18nManager.forceRTL(newLang === 'ar');
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarInactiveTintColor: '#999',
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
            height: 60,
            paddingBottom: 5,
          },
          android: {
            height: 60,
            paddingBottom: 5,
          },
        }),
        headerStyle: {
          backgroundColor: '#f8f9fa',
        },
        headerTitleStyle: {
          fontWeight: '600',
          color: '#734194',
        },
        headerTitleAlign: 'center',
        headerRight: () => (
          <Pressable onPress={switchLanguage} style={{ paddingHorizontal: 15 }}>
            <Text style={{ fontSize: 14, color: '#007bff' }}>
              {isRTL ? 'English' : 'العربية'}
            </Text>
          </Pressable>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: isRTL ? 'الرئيسية' : 'Home',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={26} color={color} />,
        }}
      />
      <Tabs.Screen
        name="goals"
        options={{
          title: isRTL ? 'الأهداف' : 'Goals',
          tabBarIcon: ({ color }) => <Ionicons name="trophy" size={26} color={color} />,
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: isRTL ? 'المستشار' : 'Chatbot',
          tabBarIcon: ({ color }) => <Ionicons name="chatbubble-ellipses" size={26} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: isRTL ? 'الحساب' : 'Profile',
          tabBarIcon: ({ color }) => <Ionicons name="person-circle" size={26} color={color} />,
        }}
      />
    </Tabs>
  );
}
