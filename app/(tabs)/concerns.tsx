
import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { Concern, getConcerns, subscribe, updateConcern } from '@/context/ConcernsStore';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Modal, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

const INITIAL_CONCERNS: Concern[] = getConcerns();

export default function ConcernsScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const params = useLocalSearchParams<{ filter?: string, openId?: string }>();
  const [concerns, setConcerns] = useState<Concern[]>(INITIAL_CONCERNS);
  const [filter, setFilter] = useState('All');
  const [selectedConcern, setSelectedConcern] = useState<Concern | null>(null);
  
  const isAdmin = user?.role === 'admin';
  const isTeacher = user?.role === 'teacher';
  const isParent = user?.role === 'parent';

  useEffect(() => {
    if (params?.filter && typeof params.filter === 'string') {
      setFilter(params.filter);
    }
    if (params?.openId && typeof params.openId === 'string') {
      const match = getConcerns().find(c => c.id === params.openId);
      if (match) setSelectedConcern(match);
    }
  }, [params?.filter, params?.openId]);

  useEffect(() => {
    const unsub = subscribe(setConcerns);
    return () => {
      unsub();
    };
  }, []);

  const filteredData = concerns.filter(item => {
    if (filter === 'All') return true;
    if (filter === 'Active') return item.status !== 'Resolved';
    if (filter === 'High Priority') return item.priority === 'High';
    if (filter === 'Escalated') return item.escalated;
    if (filter === 'Resolved') return item.status === 'Resolved';
    return true;
  });

  const handleResolve = (id: string) => {
      Alert.alert('Resolve Concern', 'Are you sure you want to mark this concern as resolved?', [
          { text: 'Cancel', style: 'cancel' },
          { 
              text: 'Resolve', 
              onPress: () => {
                  updateConcern(id, c => ({ ...c, status: 'Resolved', escalated: false }));
                  setSelectedConcern(null);
              }
          }
      ]);
  };

  const handleEscalate = (id: string) => {
      Alert.alert('Escalate Concern', 'Escalate this concern to Admin immediately?', [
          { text: 'Cancel', style: 'cancel' },
          {
              text: 'Escalate',
              onPress: () => {
                  updateConcern(id, c => ({ ...c, status: 'Escalated', escalated: true, escalationReason: 'Manual Escalation' }));
                  setSelectedConcern(null);
              }
          }
      ]);
  };

  const handleReassign = (id: string) => {
    Alert.alert('Reassign', 'Reassigned to Counselor (Mock).');
  };

  const renderItem = ({ item }: { item: Concern }) => (
    <TouchableOpacity onPress={() => setSelectedConcern(item)}>
        <Card 
        style={[
            styles.card, 
            item.priority === 'High' && styles.highPriorityCard,
            item.priority === 'Medium' && styles.mediumPriorityCard,
            item.priority === 'Low' && styles.lowPriorityCard,
            item.status === 'Resolved' && styles.resolvedCard,
            item.escalated && styles.escalatedCard
        ]}
        >
        <View style={styles.cardHeader}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
                <Badge 
                text={item.priority} 
                variant={item.priority.toLowerCase() as any} 
                />
                {item.escalated && (
                    <Badge text="AUTO-ESCALATED" variant="high" />
                )}
            </View>
            <ThemedText style={styles.date}>2h ago</ThemedText>
        </View>
        
        <ThemedText type="defaultSemiBold" style={styles.cardTitle}>{item.title}</ThemedText>
        <ThemedText style={styles.cardCategory}>{item.category} • {item.student}</ThemedText>
        
        {item.escalated && (
            <ThemedText style={styles.escalationReason}>⚠️ {item.escalationReason}</ThemedText>
        )}

        {item.timer && item.status !== 'Resolved' && (
            <View style={styles.timerContainer}>
                <IconSymbol name="clock.fill" size={14} color={Colors.light.warning} />
                <ThemedText style={styles.timerText}>{item.timer} until escalation</ThemedText>
            </View>
        )}
        </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">Concerns</ThemedText>
        {isParent && (
          <Button title="Submit New Concern" size="sm" variant="primary" onPress={() => router.push('/submit-concern')} />
        )}
      </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters} contentContainerStyle={{ paddingHorizontal: 20 }}>
          {['All', 'Active', 'High Priority', 'Escalated', 'Resolved'].map((f) => (
             isAdmin && f === 'Escalated' ? (
                <TouchableOpacity key={f} onPress={() => setFilter(f)} style={[styles.filterChip, styles.escalatedChip, filter === f && styles.escalatedChipActive]}>
                    <ThemedText style={[styles.filterText, filter === f && styles.filterTextActive, { color: filter === f ? '#fff' : Colors.light.error }]}>{f}</ThemedText>
                </TouchableOpacity>
             ) : (
                <TouchableOpacity 
                    key={f} 
                    style={[styles.filterChip, filter === f && styles.filterChipActive]}
                    onPress={() => setFilter(f)}
                >
                    <ThemedText style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</ThemedText>
                </TouchableOpacity>
             )
          ))}
        </ScrollView>

      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />

      {/* Concern Detail Modal */}
      <Modal visible={!!selectedConcern} animationType="slide" presentationStyle="pageSheet">
          {selectedConcern && (
            <View style={styles.modalContainer}>
                <View style={styles.modalHeader}>
                    <ThemedText type="subtitle">Concern Details</ThemedText>
                    <Button title="Close" variant="ghost" onPress={() => setSelectedConcern(null)} />
                </View>
                <ScrollView contentContainerStyle={{ padding: 20 }}>
                    <View style={styles.detailHeader}>
                        <Badge text={selectedConcern!.priority} variant={selectedConcern!.priority.toLowerCase() as any} size="lg" />
                        <ThemedText style={styles.statusBadge}>{selectedConcern!.status}</ThemedText>
                    </View>
                    
                    <ThemedText type="title" style={{ marginTop: 16 }}>{selectedConcern!.title}</ThemedText>
                    <ThemedText style={{ color: '#666', marginTop: 4 }}>Student: {selectedConcern!.student}</ThemedText>
                    <ThemedText style={{ color: '#666' }}>Category: {selectedConcern!.category}</ThemedText>

                    <View style={styles.divider} />

                    <ThemedText type="defaultSemiBold">Description</ThemedText>
                    <ThemedText style={{ marginTop: 8, lineHeight: 22 }}>{selectedConcern!.description}</ThemedText>

                    {selectedConcern!.escalated && (
                        <Card style={styles.escalationBox}>
                            <ThemedText style={{ color: Colors.light.error, fontWeight: 'bold' }}>ESCALATED TO ADMIN</ThemedText>
                            <ThemedText style={{ marginTop: 4 }}>Reason: {selectedConcern!.escalationReason}</ThemedText>
                        </Card>
                    )}

                    <View style={styles.divider} />

                    <ThemedText type="defaultSemiBold">Actions</ThemedText>
                    <View style={styles.actionGrid}>
                        {(isTeacher || isAdmin) && selectedConcern!.status !== 'Resolved' && (
                             <Button title="Mark Resolved" size="sm" onPress={() => handleResolve(selectedConcern!.id)} style={{ width: 140 }} />
                        )}
                        
                        {isTeacher && !selectedConcern!.escalated && selectedConcern!.status !== 'Resolved' && (
                             <Button title="Escalate" size="sm" variant="outline" onPress={() => handleEscalate(selectedConcern!.id)} style={{ width: 140 }} />
                        )}

                        {isAdmin && selectedConcern!.escalated && (
                             <Button title="Reassign" size="sm" variant="outline" onPress={() => handleReassign(selectedConcern!.id)} style={{ width: 140 }} />
                        )}
                    </View>
                </ScrollView>
            </View>
          )}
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filters: {
    marginTop: 16,
    marginBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: Colors.light.primary,
  },
  filterText: {
    color: Colors.light.text,
  },
  filterTextActive: {
    color: '#fff',
  },
  escalatedChip: {
      backgroundColor: '#FEF2F2',
      borderWidth: 1,
      borderColor: Colors.light.error,
  },
  escalatedChipActive: {
      backgroundColor: Colors.light.error,
  },
  listContent: {
    padding: 20,
  },
  card: {
    marginBottom: 16,
  },
  highPriorityCard: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.light.error,
  },
  mediumPriorityCard: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.light.warning,
  },
  lowPriorityCard: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.light.info,
  },
  resolvedCard: {
    borderWidth: 1,
    borderColor: Colors.light.success,
  },
  escalatedCard: {
      borderColor: Colors.light.error,
      borderWidth: 1,
      backgroundColor: '#FEF2F2',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
  cardTitle: {
    marginBottom: 4,
  },
  cardCategory: {
    fontSize: 12,
    color: '#666',
  },
  escalationReason: {
      marginTop: 8,
      fontSize: 12,
      color: Colors.light.error,
      fontWeight: 'bold',
  },
  timerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
      backgroundColor: '#FFFBEB',
      padding: 4,
      borderRadius: 4,
      alignSelf: 'flex-start',
  },
  timerText: {
      fontSize: 10,
      color: Colors.light.warning,
      marginLeft: 4,
      fontWeight: 'bold',
  },
  modalContainer: {
      flex: 1,
      backgroundColor: '#fff',
  },
  modalHeader: {
      padding: 20,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: '#f0f0f0',
  },
  detailHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
  },
  statusBadge: {
      fontSize: 12,
      fontWeight: 'bold',
      color: '#666',
      textTransform: 'uppercase',
  },
  divider: {
      height: 1,
      backgroundColor: '#f0f0f0',
      marginVertical: 20,
  },
  escalationBox: {
      marginTop: 20,
      backgroundColor: '#FEF2F2',
      borderColor: Colors.light.error,
  },
  actionGrid: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 12,
  }
});
