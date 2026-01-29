
import React from 'react';
import { StyleSheet, View, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

const STUDENTS = [
  { id: '1', name: 'Alex Doe', gpa: '3.8', attendance: '98%' },
  { id: '2', name: 'Jane Smith', gpa: '3.5', attendance: '95%' },
  { id: '3', name: 'Bob Johnson', gpa: '2.9', attendance: '88%' },
];

export default function StudentsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">My Students</ThemedText>
      </View>

      <FlatList
        data={STUDENTS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card style={styles.studentCard}>
            <View style={styles.avatar}>
               <IconSymbol name="person.fill" size={24} color="#666" />
            </View>
            <View style={styles.info}>
              <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
              <View style={styles.stats}>
                <ThemedText style={styles.stat}>GPA: {item.gpa}</ThemedText>
                <ThemedText style={styles.stat}>•</ThemedText>
                <ThemedText style={styles.stat}>Attendance: {item.attendance}</ThemedText>
              </View>
            </View>
            <TouchableOpacity style={styles.actionBtn}>
              <IconSymbol name="chevron.right" size={20} color="#ccc" />
            </TouchableOpacity>
          </Card>
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    padding: 20,
  },
  listContent: {
    padding: 20,
  },
  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  stat: {
    fontSize: 12,
    color: '#666',
    marginRight: 8,
  },
  actionBtn: {
    padding: 8,
  },
});
