
import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Input } from '@/components/ui/Input';
import { Colors } from '@/constants/theme';
import React, { useState } from 'react';
import { FlatList, Modal, SafeAreaView, StyleSheet, TouchableOpacity, View } from 'react-native';

const INITIAL_USERS = [
  { id: '1', name: 'John Doe', email: 'john@parent.com', role: 'Parent', status: 'Active' },
  { id: '2', name: 'Jane Smith', email: 'jane@teacher.com', role: 'Teacher', status: 'Active' },
  { id: '3', name: 'Admin User', email: 'admin@doer.com', role: 'Admin', status: 'Active' },
  { id: '4', name: 'Bob Wilson', email: 'bob@teacher.com', role: 'Teacher', status: 'Pending' },
];

export default function UsersScreen() {
  const [activeTab, setActiveTab] = useState('Parents');
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState(INITIAL_USERS);
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<'Parent' | 'Teacher' | 'Admin'>('Parent');

  const filteredUsers = users.filter(u => {
    const matchesTab = 
      (activeTab === 'Parents' && u.role === 'Parent') ||
      (activeTab === 'Teachers' && u.role === 'Teacher') ||
      (activeTab === 'Admins' && u.role === 'Admin');
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleAddUser = () => {
    if (!newName.trim() || !newEmail.trim()) return;
    setUsers(prev => [{ id: String(prev.length + 1), name: newName, email: newEmail, role: newRole, status: 'Active' }, ...prev]);
    setNewName('');
    setNewEmail('');
    setNewRole('Parent');
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">User Management</ThemedText>
        <Button title="Add User" size="sm" icon="plus" onPress={() => setModalVisible(true)} />
      </View>

      <View style={styles.tabs}>
        {['Parents', 'Teachers', 'Admins'].map((tab) => (
          <TouchableOpacity 
            key={tab} 
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <ThemedText style={{ color: activeTab === tab ? Colors.light.accent : Colors.light.textSecondary, fontWeight: activeTab === tab ? 'bold' : 'normal' }}>
              {tab}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.searchContainer}>
        <Input 
          placeholder="Search users..." 
          value={search} 
          onChangeText={setSearch} 
          style={{ marginBottom: 0 }}
        />
      </View>

      <FlatList
        data={filteredUsers}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card style={styles.userCard}>
            <View style={styles.userInfo}>
              <View style={styles.avatar}>
                <ThemedText style={{ color: '#fff' }}>{item.name[0]}</ThemedText>
              </View>
              <View>
                <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
                <ThemedText style={{ fontSize: 12, color: '#666' }}>{item.email}</ThemedText>
              </View>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
               <Badge text={item.status} variant={item.status === 'Active' ? 'success' : 'medium'} />
               <View style={styles.actions}>
                 <TouchableOpacity style={{ marginRight: 12 }}><IconSymbol name="gear" size={20} color="#999" /></TouchableOpacity>
                 <TouchableOpacity><IconSymbol name="xmark.circle.fill" size={20} color={Colors.light.error} /></TouchableOpacity>
               </View>
            </View>
          </Card>
        )}
        contentContainerStyle={styles.list}
      />

      <Modal visible={modalVisible} animationType="slide">
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.light.background }}>
          <View style={{ padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee' }}>
            <ThemedText type="title">Add New User</ThemedText>
            <Button title="Close" variant="ghost" onPress={() => setModalVisible(false)} />
          </View>
          <View style={{ padding: 20 }}>
            <Input label="Full Name" placeholder="Jane Doe" value={newName} onChangeText={setNewName} />
            <Input label="Email" placeholder="jane@example.com" keyboardType="email-address" value={newEmail} onChangeText={setNewEmail} />
            <View style={{ flexDirection: 'row', marginTop: 12 }}>
              {(['Parent', 'Teacher', 'Admin'] as const).map(r => (
                <TouchableOpacity key={r} style={[styles.roleChip, newRole === r && styles.roleChipActive]} onPress={() => setNewRole(r)}>
                  <ThemedText style={{ color: newRole === r ? Colors.light.accent : Colors.light.textSecondary }}>{r}</ThemedText>
                </TouchableOpacity>
              ))}
            </View>
            <Button title="Create User" onPress={handleAddUser} style={{ marginTop: 20 }} />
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
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    paddingVertical: 12,
    marginRight: 24,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: Colors.light.accent,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  list: {
    paddingHorizontal: 20,
  },
  userCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 8,
  },
  roleChip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    marginRight: 8,
  },
  roleChipActive: {
    borderColor: Colors.light.accent,
    backgroundColor: 'rgba(107,159,62,0.08)',
  },
});
