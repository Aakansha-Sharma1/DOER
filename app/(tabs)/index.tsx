
import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Logo } from '@/components/ui/Logo';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { Concern, getConcerns, subscribe } from '@/context/ConcernsStore';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const renderDashboard = () => {
    switch (user.role) {
      case 'parent':
        return <ParentDashboard />;
      case 'teacher':
        return <TeacherDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <ParentDashboard />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Logo size={40} />
            <View>
              <ThemedText type="subtitle">Welcome back,</ThemedText>
              <ThemedText type="title">{user.name}</ThemedText>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/(tabs)/messages')}>
              <IconSymbol name="bell.fill" size={24} color={Colors.light.background} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.profileButton} onPress={() => signOut()}>
              <IconSymbol name="lock.fill" size={24} color={Colors.light.background} />
            </TouchableOpacity>
          </View>
        </View>

        {renderDashboard()}

      </ScrollView>

      {user.role === 'parent' && (
        <TouchableOpacity 
          style={styles.fab}
          onPress={() => router.push('/submit-concern')}
        >
          <IconSymbol name="plus" size={32} color="#fff" />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

function ParentDashboard() {
  const router = useRouter();
  const [concerns, setConcerns] = useState<Concern[]>(getConcerns());
  useEffect(() => {
    const unsub = subscribe(setConcerns);
    return () => {
      unsub();
    };
  }, []);
  const activeCount = concerns.filter(c => c.status !== 'Resolved').length;
  const resolvedCount = concerns.filter(c => c.status === 'Resolved').length;
  const latest = concerns.slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0];
  const timeAgo = (ts?: string) => {
    if (!ts) return '';
    const diff = Date.now() - new Date(ts).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    return `${h}h ago`;
  };
  return (
    <View style={styles.dashboardContainer}>
      {/* Student Stats */}
      <Card variant="elevated" style={styles.statsCard}>
        <View style={styles.studentInfo}>
           <View style={styles.avatarPlaceholder} />
           <View>
             <ThemedText type="defaultSemiBold">Alex Doe</ThemedText>
             <ThemedText style={{ fontSize: 12, color: '#666' }}>Grade 10 • Class B</ThemedText>
           </View>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <ThemedText type="heading" style={{ color: Colors.light.accent }}>3.8</ThemedText>
            <ThemedText style={styles.statLabel}>GPA</ThemedText>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <ThemedText type="heading" style={{ color: Colors.light.accent }}>98%</ThemedText>
            <ThemedText style={styles.statLabel}>Attendance</ThemedText>
          </View>
        </View>
      </Card>

      {/* Overview Cards */}
      <View style={styles.grid}>
        <Card style={[styles.gridItem, { backgroundColor: '#FFF5F5', borderColor: '#FED7D7', borderWidth: 1 }]}>
          <IconSymbol name="exclamationmark.circle.fill" size={24} color="#DC2626" />
          <ThemedText type="heading" style={{ marginTop: 8 }}>{activeCount}</ThemedText>
          <ThemedText style={{ fontSize: 12, color: '#666' }}>Active Concerns</ThemedText>
        </Card>
        <Card style={[styles.gridItem, { backgroundColor: '#F0FFF4', borderColor: '#C6F6D5', borderWidth: 1 }]}>
          <IconSymbol name="checkmark.circle.fill" size={24} color="#6B9F3E" />
          <ThemedText type="heading" style={{ marginTop: 8 }}>{resolvedCount}</ThemedText>
          <ThemedText style={{ fontSize: 12, color: '#666' }}>Resolved</ThemedText>
        </Card>
      </View>

      {/* Latest Updates */}
      <ThemedText type="defaultSemiBold" style={{ marginVertical: 16 }}>Latest Updates</ThemedText>
      <Card variant="outlined">
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
          <Badge text={latest ? latest.priority : '—'} variant={(latest ? latest.priority.toLowerCase() : 'medium') as any} />
          <ThemedText style={{ fontSize: 12, color: '#666' }}>{latest ? timeAgo(latest.timestamp) : ''}</ThemedText>
        </View>
        <ThemedText style={{ marginBottom: 8 }}>{latest ? `${latest.title} • ${latest.category}` : ''}</ThemedText>
        <Button title="View Details" variant="outline" size="sm" onPress={() => latest ? router.push(`/(tabs)/concerns?openId=${latest.id}`) : undefined} />
      </Card>
    </View>
  );
}

function TeacherDashboard() {
  const router = useRouter();
  return (
    <View style={styles.dashboardContainer}>
      {/* Quick Stats Bar */}
      <View style={styles.grid}>
         <Card style={[styles.gridItem, { borderColor: Colors.light.error, borderWidth: 1 }]}>
            <ThemedText type="heading" style={{ color: Colors.light.error }}>3</ThemedText>
            <ThemedText style={{ fontSize: 12 }}>High Priority</ThemedText>
         </Card>
         <Card style={[styles.gridItem, { borderColor: Colors.light.warning, borderWidth: 1 }]}>
            <ThemedText type="heading" style={{ color: Colors.light.warning }}>5</ThemedText>
            <ThemedText style={{ fontSize: 12 }}>Medium</ThemedText>
         </Card>
         <Card style={[styles.gridItem, { borderColor: Colors.light.success, borderWidth: 1 }]}>
            <ThemedText type="heading" style={{ color: Colors.light.success }}>12</ThemedText>
            <ThemedText style={{ fontSize: 12 }}>Resolved</ThemedText>
         </Card>
      </View>

      {/* Schedule */}
      <ThemedText type="defaultSemiBold" style={{ marginVertical: 16 }}>Schedule</ThemedText>
      <Card>
        <View style={styles.scheduleItem}>
          <ThemedText style={styles.time}>09:00 AM</ThemedText>
          <View style={styles.eventInfo}>
            <ThemedText type="defaultSemiBold">Meeting with Mrs. Smith</ThemedText>
            <ThemedText style={{ fontSize: 12, color: '#666' }}>Concern: Bullying Incident</ThemedText>
          </View>
        </View>
        <View style={[styles.scheduleItem, { borderBottomWidth: 0 }]}>
          <ThemedText style={styles.time}>10:30 AM</ThemedText>
          <View style={styles.eventInfo}>
            <ThemedText type="defaultSemiBold">Math Class 10-B</ThemedText>
            <ThemedText style={{ fontSize: 12, color: '#666' }}>Room 302</ThemedText>
          </View>
        </View>
      </Card>
    </View>
  );
}

function AdminDashboard() {
  const router = useRouter();
  return (
    <View style={styles.dashboardContainer}>
      {/* Critical Alerts Bar */}
      <View style={styles.criticalBanner}>
         <IconSymbol name="exclamationmark.triangle.fill" size={24} color="#fff" />
         <ThemedText style={{ color: '#fff', marginLeft: 12, fontWeight: 'bold' }}>2 Concerns Auto-Escalated</ThemedText>
         <Button title="View" size="sm" variant="ghost" textStyle={{ color: '#fff' }} style={{ marginLeft: 'auto' }} onPress={() => router.push('/(tabs)/concerns?filter=Escalated')} />
      </View>

      {/* Real-time Metrics */}
      <View style={[styles.grid, { marginTop: 16 }]}>
         <Card style={styles.metricCard}>
            <ThemedText style={styles.metricLabel}>Total Active</ThemedText>
            <ThemedText type="heading">24</ThemedText>
         </Card>
         <Card style={[styles.metricCard, { borderColor: Colors.light.error, borderWidth: 1 }]}>
            <ThemedText style={[styles.metricLabel, { color: Colors.light.error }]}>High Priority</ThemedText>
            <ThemedText type="heading" style={{ color: Colors.light.error }}>8</ThemedText>
            <View style={styles.pulsingDot} />
         </Card>
      </View>
      <View style={[styles.grid, { marginTop: 12 }]}>
         <Card style={styles.metricCard}>
            <ThemedText style={styles.metricLabel}>Escalated</ThemedText>
            <ThemedText type="heading" style={{ color: Colors.light.error }}>3</ThemedText>
         </Card>
         <Card style={styles.metricCard}>
            <ThemedText style={styles.metricLabel}>Resolution Rate</ThemedText>
            <ThemedText type="heading" style={{ color: Colors.light.success }}>92%</ThemedText>
         </Card>
      </View>

      {/* Live Activity Feed */}
      <ThemedText type="defaultSemiBold" style={{ marginVertical: 16 }}>Live Activity</ThemedText>
      <Card>
        <View style={styles.activityItem}>
          <View style={[styles.activityDot, { backgroundColor: Colors.light.success }]} />
          <View>
            <ThemedText style={{ fontSize: 14 }}>Teacher Johnson resolved case #123</ThemedText>
            <ThemedText style={{ fontSize: 12, color: '#999' }}>2 mins ago</ThemedText>
          </View>
        </View>
        <View style={styles.activityItem}>
          <View style={[styles.activityDot, { backgroundColor: Colors.light.error }]} />
          <View>
            <ThemedText style={{ fontSize: 14 }}>New High Priority concern detected</ThemedText>
            <ThemedText style={{ fontSize: 12, color: '#999' }}>15 mins ago</ThemedText>
          </View>
        </View>
        <View style={[styles.activityItem, { borderBottomWidth: 0 }]}>
          <View style={[styles.activityDot, { backgroundColor: Colors.light.warning }]} />
          <View>
            <ThemedText style={{ fontSize: 14 }}>System Auto-Escalated case #105</ThemedText>
            <ThemedText style={{ fontSize: 12, color: '#999' }}>1 hour ago</ThemedText>
          </View>
        </View>
      </Card>

      {/* Quick Actions Grid */}
      <ThemedText type="defaultSemiBold" style={{ marginVertical: 16 }}>Quick Actions</ThemedText>
      <View style={styles.grid}>
        <Button title="Add User" variant="outline" style={{ flex: 1, marginRight: 8 }} />
        <Button title="Export Report" variant="outline" style={{ flex: 1, marginLeft: 8 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 80,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  dashboardContainer: {
    gap: 0,
  },
  statsCard: {
    marginBottom: 20,
    padding: 20,
  },
  studentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eee',
    marginRight: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#eee',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    gap: 12,
  },
  gridItem: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scheduleItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  time: {
    width: 80,
    fontWeight: 'bold',
    color: Colors.light.primary,
  },
  eventInfo: {
    flex: 1,
  },
  criticalBanner: {
    backgroundColor: Colors.light.error,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricCard: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  pulsingDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.light.error,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
});
