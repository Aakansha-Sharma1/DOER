
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/Button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Input } from '@/components/ui/Input';
import { Colors } from '@/constants/theme';
import React, { useState } from 'react';
import { FlatList, Modal, SafeAreaView, StyleSheet, TouchableOpacity, View } from 'react-native';

const INITIAL_MESSAGES = [
  {
    id: '1',
    name: 'Mrs. Smith',
    lastMessage: 'I have received your concern regarding...',
    time: '10:30 AM',
    unread: 1,
  },
  {
    id: '2',
    name: 'Mr. Johnson',
    lastMessage: 'Please schedule a meeting for next week.',
    time: 'Yesterday',
    unread: 0,
  },
];

export default function MessagesScreen() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [modalVisible, setModalVisible] = useState(false);
  const [selected, setSelected] = useState<typeof INITIAL_MESSAGES[0] | null>(null);
  const [recipient, setRecipient] = useState('');
  const [content, setContent] = useState('');

  const handleSend = () => {
    if (!recipient.trim() || !content.trim()) return;
    setMessages(prev => [{ id: String(prev.length + 1), name: recipient, lastMessage: content, time: 'Now', unread: 0 }, ...prev]);
    setRecipient('');
    setContent('');
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">Messages</ThemedText>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
           <IconSymbol name="plus" size={24} color={Colors.light.accent} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.messageItem} onPress={() => setSelected(item)}>
            <View style={styles.avatar}>
              <ThemedText style={{ color: '#fff', fontWeight: 'bold' }}>{item.name[0]}</ThemedText>
            </View>
            <View style={styles.messageContent}>
              <View style={styles.messageHeader}>
                <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
                <ThemedText style={styles.time}>{item.time}</ThemedText>
              </View>
              <ThemedText numberOfLines={1} style={styles.preview}>
                {item.lastMessage}
              </ThemedText>
            </View>
            {item.unread > 0 && (
              <View style={styles.unreadBadge}>
                <ThemedText style={styles.unreadText}>{item.unread}</ThemedText>
              </View>
            )}
          </TouchableOpacity>
        )}
      />

      <Modal visible={modalVisible} animationType="slide">
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.light.background }}>
          <View style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <ThemedText type="title">New Message</ThemedText>
            <Button title="Close" variant="ghost" onPress={() => setModalVisible(false)} />
          </View>
          <View style={{ padding: 20 }}>
            <Input label="Recipient" placeholder="Enter name" value={recipient} onChangeText={setRecipient} />
            <Input label="Message" placeholder="Type your message..." value={content} onChangeText={setContent} multiline numberOfLines={5} style={{ marginTop: 12 }} />
            <Button title="Send" onPress={handleSend} style={{ marginTop: 20 }} />
          </View>
        </SafeAreaView>
      </Modal>
      <Modal visible={!!selected} animationType="slide" onRequestClose={() => setSelected(null)}>
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.light.background }}>
          <View style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <ThemedText type="title">{selected?.name}</ThemedText>
            <Button title="Close" variant="ghost" onPress={() => setSelected(null)} />
          </View>
          <View style={{ padding: 20 }}>
            <ThemedText style={{ color: '#666' }}>{selected?.lastMessage}</ThemedText>
            <View style={{ marginTop: 12 }}>
              <ThemedText style={{ fontSize: 12, color: '#999' }}>Time: {selected?.time}</ThemedText>
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  messageItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.light.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  preview: {
    color: '#666',
  },
  unreadBadge: {
    backgroundColor: Colors.light.accent,
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  unreadText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
