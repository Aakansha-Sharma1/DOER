
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Colors } from '@/constants/theme';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Switch, View } from 'react-native';

const KEYWORDS = [
  { id: '1', word: 'bully', priority: 'High', weight: 10 },
  { id: '2', word: 'scared', priority: 'High', weight: 8 },
  { id: '3', word: 'homework', priority: 'Low', weight: 2 },
  { id: '4', word: 'grade', priority: 'Medium', weight: 5 },
];

export default function SettingsScreen() {
  const [autoEscalate, setAutoEscalate] = useState(true);
  const [weekendPause, setWeekendPause] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="title" style={{ marginBottom: 20 }}>Settings & AI Config</ThemedText>

        {/* AI Configuration removed for Admin compliance */}

        <Card style={styles.section}>
          <ThemedText type="defaultSemiBold" style={{ marginBottom: 16 }}>Auto-Escalation Rules</ThemedText>
          
          <View style={styles.settingRow}>
            <View>
              <ThemedText>Enable Auto-Escalation</ThemedText>
              <ThemedText style={styles.settingDesc}>Escalate unresolved issues after 24h</ThemedText>
            </View>
            <Switch value={autoEscalate} onValueChange={setAutoEscalate} trackColor={{ true: Colors.light.accent }} />
          </View>

          <View style={styles.settingRow}>
            <View>
              <ThemedText>Weekend/Holiday Pause</ThemedText>
              <ThemedText style={styles.settingDesc}>Stop timers during non-school days</ThemedText>
            </View>
            <Switch value={weekendPause} onValueChange={setWeekendPause} trackColor={{ true: Colors.light.accent }} />
          </View>

          <Input label="High Priority Timer (hours)" value="8" keyboardType="numeric" style={{ marginTop: 8 }} />
        </Card>

        <ThemedText type="subtitle" style={styles.sectionTitle}>School Settings</ThemedText>
        <Card style={styles.section}>
           <Button title="Manage Academic Calendar" variant="outline" style={{ marginBottom: 12 }} />
           <Button title="Privacy & Compliance (FERPA)" variant="outline" style={{ marginBottom: 12 }} />
           <Button title="Integration Settings" variant="outline" />
        </Card>

        <Button title="Export Audit Logs" variant="secondary" style={{ marginTop: 20 }} onPress={() => Alert.alert('Exported', 'System audit logs exported successfully (mock).')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    marginTop: 8,
    marginBottom: 12,
    color: Colors.light.textSecondary,
  },
  section: {
    padding: 16,
    marginBottom: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
    backgroundColor: '#fff',
  },
  addChip: {
    borderStyle: 'dashed',
    borderColor: Colors.light.accent,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingDesc: {
    fontSize: 12,
    color: '#999',
  },
});
