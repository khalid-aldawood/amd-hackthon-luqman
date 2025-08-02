import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  I18nManager,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { askChatbot } from '@/lib/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Message {
  text: string;
  role: 'user' | 'assistant';
}

export default function ChatPage() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const switchLanguage = async () => {
    const newLang = isRTL ? 'en' : 'ar';
    await AsyncStorage.setItem('lang', newLang);
    await i18n.changeLanguage(newLang);
    I18nManager.forceRTL(newLang === 'ar');
  };

  const loadChatHistory = async () => {
    const stored = await AsyncStorage.getItem('chatHistory');
    if (stored) setMessages(JSON.parse(stored));
  };

  const saveChatHistory = async (newMessages: Message[]) => {
    await AsyncStorage.setItem('chatHistory', JSON.stringify(newMessages));
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const token = await AsyncStorage.getItem('token');
    if (!token) {
      Alert.alert(t('error'), t('login_required'));
      return;
    }

    const userMsg: Message = { text: input.trim(), role: 'user' };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    saveChatHistory(updatedMessages);
    setInput('');
    setIsTyping(true);

    try {
      const response = await askChatbot(input.trim(), token);
      const assistantMsg: Message = { text: response.response, role: 'assistant' };
      const allMessages = [...updatedMessages, assistantMsg];
      setMessages(allMessages);
      saveChatHistory(allMessages);
    } catch (err: any) {
      Alert.alert(t('error'), err.message || 'Failed to send');
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages, isTyping]);

  useEffect(() => {
    (async () => {
      const lang = await AsyncStorage.getItem('lang');
      if (lang && lang !== i18n.language) {
        await i18n.changeLanguage(lang);
        I18nManager.forceRTL(lang === 'ar');
      }
      await loadChatHistory();
    })();
  }, []);

  return (
    <LinearGradient colors={['#f2eafa', '#f9f9f9']} style={styles.container}>


      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.message,
              item.role === 'user' ? styles.userMessage : styles.botMessage,
              { alignSelf: item.role === 'user' ? 'flex-end' : 'flex-start' },
            ]}
          >
            <Text style={styles.messageText}>{item.text}</Text>
          </View>
        )}
        ListFooterComponent={
          isTyping ? (
            <View style={[styles.message, styles.botMessage]}>
              <Text style={styles.messageText}>💬 {t('typing')}...</Text>
            </View>
          ) : null
        }
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
            placeholder={t('type_message')}
            value={input}
            onChangeText={setInput}
            multiline
            editable={!isTyping}
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend} disabled={isTyping}>
            <Text style={styles.sendText}>{t('send')}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#e7e1f7',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#734194',
  },
  switchButton: {
    fontSize: 14,
    color: '#007AFF',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    maxHeight: 100,
    padding: 10,
    fontSize: 16,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: '#6defd1',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  sendText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  message: {
    padding: 12,
    borderRadius: 12,
    marginVertical: 6,
    maxWidth: '85%',
  },
  userMessage: {
    backgroundColor: '#d4f8e8',
  },
  botMessage: {
    backgroundColor: '#f0e7ff',
  },
  messageText: {
    fontSize: 16,
    color: '#333',
  },
});
