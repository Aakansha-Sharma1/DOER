
import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/theme';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';

const TEACHER_PERFORMANCE = [
  { id: '1', name: 'Mrs. Smith', score: 98, resolved: 45, avgTime: '2h' },
  { id: '2', name: 'Mr. Johnson', score: 92, resolved: 38, avgTime: '4h' },
  { id: '3', name: 'Ms. Davis', score: 88, resolved: 30, avgTime: '5h' },
];

function ProgressBar({ progress, color }: { progress: number; color: string }) {
  return (
    <View style={{ height: 8, backgroundColor: '#eee', borderRadius: 4, overflow: 'hidden', flex: 1 }}>
      <View style={{ width: `${progress}%`, height: '100%', backgroundColor: color }} />
    </View>
  );
}

export default function AnalyticsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="title" style={{ marginBottom: 20 }}>Analytics & Reports</ThemedText>

        <View style={styles.grid}>
           <Card style={styles.statCard}>
             <ThemedText style={styles.statLabel}>Resolution Rate</ThemedText>
             <ThemedText type="heading" style={{ color: Colors.light.success }}>94%</ThemedText>
             <ThemedText style={{ fontSize: 10, color: Colors.light.success }}>+2.5% vs last month</ThemedText>
           </Card>
           <Card style={styles.statCard}>
             <ThemedText style={styles.statLabel}>Avg Response</ThemedText>
             <ThemedText type="heading">3.2h</ThemedText>
             <ThemedText style={{ fontSize: 10, color: Colors.light.success }}>-15m vs last month</ThemedText>
           </Card>
        </View>

        <ThemedText type="subtitle" style={{ marginVertical: 16 }}>Teacher Leaderboard</ThemedText>
        {TEACHER_PERFORMANCE.map((teacher, index) => (
          <Card key={teacher.id} style={{ marginBottom: 12, padding: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
               <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                 <ThemedText style={{ width: 24, fontWeight: 'bold', color: '#666' }}>#{index + 1}</ThemedText>
                 <ThemedText type="defaultSemiBold">{teacher.name}</ThemedText>
               </View>
               <Badge text={`${teacher.score} pts`} variant="success" />
            </View>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
               <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                    <ThemedText style={{ fontSize: 12, color: '#666' }}>Resolution Rate</ThemedText>
                    <ThemedText style={{ fontSize: 12, fontWeight: 'bold' }}>{teacher.resolved} cases</ThemedText>
                  </View>
                  <ProgressBar progress={teacher.score} color={Colors.light.accent} />
               </View>
            </View>
          </Card>
        ))}

        <ThemedText type="subtitle" style={{ marginVertical: 16 }}>Priority Distribution</ThemedText>
        <Card style={{ padding: 20 }}>
           <View style={styles.distRow}>
             <ThemedText style={{ width: 60 }}>High</ThemedText>
             <ProgressBar progress={15} color={Colors.light.error} />
             <ThemedText style={{ width: 40, textAlign: 'right' }}>15%</ThemedText>
           </View>
           <View style={styles.distRow}>
             <ThemedText style={{ width: 60 }}>Medium</ThemedText>
             <ProgressBar progress={35} color={Colors.light.warning} />
             <ThemedText style={{ width: 40, textAlign: 'right' }}>35%</ThemedText>
           </View>
           <View style={styles.distRow}>
             <ThemedText style={{ width: 60 }}>Low</ThemedText>
             <ProgressBar progress={50} color={Colors.light.info} />
             <ThemedText style={{ width: 40, textAlign: 'right' }}>50%</ThemedText>
           </View>
        </Card>

        <View style={{ marginTop: 24, marginBottom: 40 }}>
            <ThemedText type="subtitle" style={{ marginBottom: 12 }}>Audit & Compliance</ThemedText>
            <Card style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View>
                    <ThemedText type="defaultSemiBold">System Audit Log</ThemedText>
                    <ThemedText style={{ fontSize: 12, color: '#666' }}>Export full activity history for compliance.</ThemedText>
                </View>
                <Button title="Export PDF" size="sm" variant="outline" onPress={() => {}} />
            </Card>
        </View>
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
  },
  grid: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  distRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
});
