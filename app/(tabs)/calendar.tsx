
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Input } from '@/components/ui/Input';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import React, { useEffect, useState } from 'react';
import { Alert, Modal, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

// Mock Data for Slots (9 AM - 4 PM)
let SLOTS_STORE = [
  { id: '1', time: '09:00 AM', status: 'booked', requestedBy: 'Mrs. Smith', reason: 'Math Concern' },
  { id: '2', time: '10:00 AM', status: 'free' },
  { id: '3', time: '11:00 AM', status: 'free' },
  { id: '4', time: '12:00 PM', status: 'blocked' }, // Lunch
  { id: '5', time: '01:00 PM', status: 'pending', requestedBy: 'Mr. Doe', reason: 'Bullying Incident' },
  { id: '6', time: '02:00 PM', status: 'free' },
  { id: '7', time: '03:00 PM', status: 'free' },
];

export default function CalendarScreen() {
  const { user } = useAuth();
  const [slots, setSlots] = useState(SLOTS_STORE);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [bookingReason, setBookingReason] = useState('');
  const [isTeacherAvailable, setIsTeacherAvailable] = useState(true); // Teacher's live status

  const handleSlotPress = (slot: any) => {
    if (user?.role === 'parent') {
      if (slot.status === 'free') {
        setSelectedSlot(slot);
        setModalVisible(true);
      }
    } else if (user?.role === 'teacher') {
      // Teacher toggles availability or views details
      if (slot.status === 'pending') {
        setSelectedSlot(slot);
        setModalVisible(true);
      } else {
        // Toggle free/blocked
        const newStatus = slot.status === 'free' ? 'blocked' : 'free';
        updateSlotStatus(slot.id, newStatus);
      }
    }
  };

  const updateSlotStatus = (id: string, status: string, extraData = {}) => {
    SLOTS_STORE = SLOTS_STORE.map(s => (s.id === id ? { ...s, status, ...extraData } : s));
    setSlots(SLOTS_STORE);
  };

  const handleBookMeeting = () => {
    if (!bookingReason.trim()) {
        Alert.alert('Error', 'Please provide a reason for the meeting.');
        return;
    }
    // Simulate WebSocket call
    setTimeout(() => {
        updateSlotStatus(selectedSlot.id, 'pending', { requestedBy: user?.name, reason: bookingReason });
        setModalVisible(false);
        setBookingReason('');
        Alert.alert('Success', 'Meeting request sent to teacher for approval.');
    }, 500);
  };

  const handleApproveRequest = () => {
      updateSlotStatus(selectedSlot.id, 'booked');
      setModalVisible(false);
      Alert.alert('Approved', 'Meeting confirmed.');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setSlots([...SLOTS_STORE]);
    }, 1000); // poll every second to reflect cross-role updates
    return () => clearInterval(interval);
  }, []);

  const renderSlot = (slot: any) => {
    let backgroundColor = '#fff';
    let borderColor = '#eee';
    let icon = null;

    if (slot.status === 'free') {
      backgroundColor = '#F0FFF4'; // Light green
      borderColor = Colors.light.success;
      icon = "checkmark.circle";
    } else if (slot.status === 'blocked') {
      backgroundColor = '#f5f5f5';
      borderColor = '#ddd';
      icon = "slash.circle";
    } else if (slot.status === 'booked') {
      backgroundColor = '#EBF8FF'; // Light blue
      borderColor = Colors.light.primary;
      icon = "person.2.fill";
    } else if (slot.status === 'pending') {
      backgroundColor = '#FFFBEB'; // Light yellow
      borderColor = Colors.light.warning;
      icon = "clock.fill";
    }

    return (
      <TouchableOpacity
        key={slot.id}
        style={[styles.slot, { backgroundColor, borderColor }]}
        onPress={() => handleSlotPress(slot)}
        disabled={user?.role === 'parent' && slot.status !== 'free'}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <ThemedText style={{ fontWeight: 'bold' }}>{slot.time}</ThemedText>
            {icon && <IconSymbol name={icon as any} size={16} color={borderColor} />}
        </View>
        <ThemedText style={{ fontSize: 12, marginTop: 4, color: '#666' }}>
            {slot.status.toUpperCase()}
        </ThemedText>
        {user?.role === 'teacher' && (slot.status === 'booked' || slot.status === 'pending') && (
            <ThemedText style={{ fontSize: 10, marginTop: 2, fontStyle: 'italic' }}>
                {slot.requestedBy}
            </ThemedText>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">
            {user?.role === 'teacher' ? 'My Schedule' : 'Book a Meeting'}
        </ThemedText>
        {user?.role === 'parent' && (
            <View style={styles.liveIndicator}>
                <View style={[styles.dot, { backgroundColor: isTeacherAvailable ? Colors.light.success : 'gray' }]} />
                <ThemedText style={{ fontSize: 12 }}>
                    {isTeacherAvailable ? 'Teacher is Online' : 'Offline'}
                </ThemedText>
            </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {user?.role === 'teacher' && (
             <View style={styles.legend}>
                <ThemedText style={{ marginBottom: 8 }}>Tap a free slot to block it. Tap a pending slot to approve.</ThemedText>
             </View>
        )}

        <View style={styles.grid}>
            {slots.map(renderSlot)}
        </View>

        {/* Upcoming Meetings List */}
        <ThemedText type="defaultSemiBold" style={{ marginTop: 24, marginBottom: 12 }}>Upcoming Confirmed Meetings</ThemedText>
        {slots.filter(s => s.status === 'booked').map(s => (
            <Card key={s.id} style={{ marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={styles.dateBox}>
                        <ThemedText style={{ fontWeight: 'bold', fontSize: 18 }}>25</ThemedText>
                        <ThemedText style={{ fontSize: 10 }}>JAN</ThemedText>
                    </View>
                    <View style={{ marginLeft: 16 }}>
                        <ThemedText type="defaultSemiBold">{s.reason || 'General Discussion'}</ThemedText>
                        <ThemedText style={{ fontSize: 12, color: '#666' }}>{s.time} • {s.requestedBy || 'Parent'}</ThemedText>
                    </View>
                </View>
            </Card>
        ))}
      </ScrollView>

      {/* Booking/Approval Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                  <ThemedText type="subtitle" style={{ marginBottom: 16 }}>
                      {user?.role === 'teacher' ? 'Approve Request' : 'Schedule Meeting'}
                  </ThemedText>
                  
                  {selectedSlot && (
                      <View style={{ marginBottom: 20 }}>
                          <ThemedText>Time: <ThemedText type="defaultSemiBold">{selectedSlot.time}</ThemedText></ThemedText>
                          {user?.role === 'teacher' && (
                              <>
                                <ThemedText>Parent: {selectedSlot.requestedBy}</ThemedText>
                                <ThemedText>Reason: {selectedSlot.reason}</ThemedText>
                              </>
                          )}
                      </View>
                  )}

                  {user?.role === 'parent' && (
                      <Input 
                        label="Reason for Meeting"
                        placeholder="Briefly describe the concern..."
                        value={bookingReason}
                        onChangeText={setBookingReason}
                        multiline
                        numberOfLines={3}
                      />
                  )}

                  <View style={styles.modalActions}>
                      <Button 
                        title="Cancel" 
                        variant="ghost" 
                        onPress={() => setModalVisible(false)} 
                        style={{ flex: 1, marginRight: 8 }}
                      />
                      <Button 
                        title={user?.role === 'teacher' ? "Approve" : "Request"} 
                        onPress={user?.role === 'teacher' ? handleApproveRequest : handleBookMeeting} 
                        style={{ flex: 1, marginLeft: 8 }}
                      />
                  </View>
              </View>
          </View>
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
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  content: {
    padding: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  slot: {
    width: '48%',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  liveIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#f0f0f0',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
  },
  dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: 6,
  },
  legend: {
      marginBottom: 16,
      padding: 12,
      backgroundColor: '#f9f9f9',
      borderRadius: 8,
  },
  dateBox: {
      alignItems: 'center',
      padding: 8,
      backgroundColor: '#f0f0f0',
      borderRadius: 8,
      minWidth: 50,
  },
  modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      padding: 20,
  },
  modalContent: {
      backgroundColor: '#fff',
      borderRadius: 16,
      padding: 24,
      elevation: 5,
  },
  modalActions: {
      flexDirection: 'row',
      marginTop: 20,
  }
});
