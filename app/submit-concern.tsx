
import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Input } from '@/components/ui/Input';
import { Colors } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Platform, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { classify, correctText } from '../utils/ai';

const STUDENTS = ['Alex Doe', 'Jane Doe'];

// AI-only enforcement: remove local correction heuristics

export default function SubmitConcernScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [description, setDescription] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(STUDENTS[0]);
  const [attachments, setAttachments] = useState<{ id: string; name: string; size: string }[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isCorrecting, setIsCorrecting] = useState(false);

  useEffect(() => {
      if (!description) return;
      const timeout = setTimeout(() => {
        setIsCorrecting(true);
        const result = correctText(description);
        if (result !== description) setDescription(result);
        setIsCorrecting(false);
      }, 300);
      return () => clearTimeout(timeout);
  }, [description]);

  const handleAnalyze = () => {
    if (!description.trim()) return;
    setAnalysisResult(null);
    setStep(2);
    setIsAnalyzing(true);
    
    const corrected = correctText(description);
    if (corrected !== description) setDescription(corrected);
    const ai = classify(corrected);
    setAnalysisResult({
      priority: ai.priority,
      category: ai.category,
      confidence: ai.confidence,
      keywords: ai.keywords,
      explanation:
        ai.priority === 'High'
          ? 'Detected safety/medical or severe behavior indicators.'
          : ai.priority === 'Medium'
          ? 'Academic, communication or moderate behavior indicators detected.'
          : 'Routine updates or suggestions detected.',
    });
    setIsAnalyzing(false);
  };


  const handleChooseFiles = () => {
    if (Platform.OS === 'web') {
      const doc = (globalThis as any).document;
      const input = doc.createElement('input');
      input.type = 'file';
      input.multiple = true;
      input.onchange = () => {
        const files = input.files ? Array.from(input.files) : [];
        const toAdd = files.map((f: any) => ({
          id: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
          name: f.name,
          size: `${Math.max(1, Math.round((f.size || 0) / 1024))} KB`,
        }));
        setAttachments(prev => [...prev, ...toAdd].slice(0, 5));
      };
      input.click();
    } else {
      try {
        // Use dynamic require to avoid compile-time dependency issues
        const DocumentPicker = require('expo-document-picker');
        DocumentPicker.getDocumentAsync({ multiple: true }).then((result: any) => {
          // result can be a single file or an array depending on platform; normalize
          const files = Array.isArray(result) ? result : (result?.assets ?? (result?.type !== 'cancel' ? [result] : []));
          const toAdd = (files || []).map((f: any) => ({
            id: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
            name: f.name || 'file',
            size: f.size ? `${Math.max(1, Math.round(f.size / 1024))} KB` : '—',
          }));
          if (toAdd.length) {
            setAttachments(prev => [...prev, ...toAdd].slice(0, 5));
          }
        }).catch(() => {
          Alert.alert('Choose Files', 'Unable to open document picker.');
        });
      } catch (e) {
        Alert.alert('Choose Files', 'Please add expo-document-picker to enable native file picking.');
      }
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(f => f.id !== id));
  };

  const handleSubmit = () => {
    Alert.alert(
        "Concern Submitted",
        "Your concern has been routed to the Class Teacher. If not resolved within 24 hours, it will automatically escalate to the Admin.",
        [
            { text: "OK", onPress: () => router.replace('/(tabs)/concerns') }
        ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 8 }}>
          <IconSymbol name="chevron.left" size={24} color={Colors.light.text} />
        </TouchableOpacity>
        <ThemedText type="subtitle">Submit Concern</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {step === 1 && (
          <View>
            <ThemedText type="defaultSemiBold" style={{ marginBottom: 12 }}>Select Student</ThemedText>
            <View style={styles.studentSelector}>
              {STUDENTS.map((student) => (
                <TouchableOpacity 
                  key={student}
                  style={[
                    styles.studentChip, 
                    selectedStudent === student && styles.studentChipActive
                  ]}
                  onPress={() => setSelectedStudent(student)}
                >
                  <ThemedText style={{ color: selectedStudent === student ? '#fff' : Colors.light.text }}>
                    {student}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.inputContainer}>
                <Input
                label="Description"
                placeholder="Describe the concern in detail..."
                multiline
                numberOfLines={6}
                style={{ height: 150, textAlignVertical: 'top' }}
                value={description}
                onChangeText={setDescription}
                autoCorrectionHint={true}
                />
                {isCorrecting && (
                    <View style={styles.correctionBadge}>
                        <ActivityIndicator size="small" color={Colors.light.accent} />
                        <ThemedText style={{ fontSize: 10, color: Colors.light.accent, marginLeft: 4 }}>AI Auto-correcting...</ThemedText>
                    </View>
                )}
            </View>
            <ThemedText style={styles.charCount}>{description.length}/2000</ThemedText>

            <View style={styles.attachmentContainer}>
              <Button title="Choose Files" variant="outline" size="sm" icon="paperclip" onPress={handleChooseFiles} />
              <ThemedText style={{ fontSize: 12, color: '#666', marginTop: 8 }}>Max 5 files, 10MB each</ThemedText>
              {!!attachments.length && (
                <View style={{ marginTop: 12, alignSelf: 'stretch' }}>
                  {attachments.map(file => (
                    <View key={file.id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}>
                      <View style={{ flex: 1 }}>
                        <ThemedText>{file.name}</ThemedText>
                        <ThemedText style={{ color: '#999', fontSize: 12 }}>{file.size}</ThemedText>
                      </View>
                      <TouchableOpacity onPress={() => removeAttachment(file.id)} style={{ padding: 4, marginLeft: 12 }}>
                        <IconSymbol name="xmark.circle.fill" size={18} color={Colors.light.error} />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>

            

            <Button title="Analyze & Preview" onPress={handleAnalyze} style={{ marginTop: 24 }} />
          </View>
        )}

        {step === 2 && (
          <View>
            {isAnalyzing ? (
              <View style={styles.analyzingContainer}>
                <ActivityIndicator size="large" color={Colors.light.accent} />
                <ThemedText type="subtitle" style={{ marginTop: 16 }}>AI Analysis in Progress...</ThemedText>
                <ThemedText style={{ textAlign: 'center', marginTop: 8, color: '#666' }}>
                  Detecting priority, sentiment, and categories.
                </ThemedText>
              </View>
            ) : (
              <View>
                {!analysisResult ? (
                  <View style={styles.analyzingContainer}>
                    <ThemedText type="subtitle" style={{ marginTop: 8 }}>Analyzed</ThemedText>
                    <ThemedText style={{ textAlign: 'center', marginTop: 6, color: '#666' }}>
                      No indicators found. You can edit and re-analyze.
                    </ThemedText>
                    <View style={styles.actionRow}>
                      <Button title="Back" variant="outline" onPress={() => setStep(1)} style={{ flex: 1, marginRight: 8 }} />
                      <Button title="Retry Analyze" onPress={handleAnalyze} style={{ flex: 1, marginLeft: 8 }} />
                    </View>
                  </View>
                ) : (
                  <View>
                    <Card style={styles.resultCard}>
                      <View style={styles.resultHeader}>
                        <Badge 
                          text={analysisResult.priority + " Priority"} 
                          variant={analysisResult.priority.toLowerCase()} 
                          size="lg"
                        />
                        <ThemedText style={{ fontWeight: 'bold', color: Colors.light.accent }}>
                          {analysisResult.confidence}% AI Confidence
                        </ThemedText>
                      </View>
                      
                      <ThemedText type="defaultSemiBold" style={{ marginTop: 16 }}>AI Explanation:</ThemedText>
                      <ThemedText style={{ fontStyle: 'italic', marginTop: 4 }}>"{analysisResult.explanation}"</ThemedText>

                      <View style={styles.tagContainer}>
                        <Badge text={analysisResult.category} variant="default" />
                        {analysisResult.keywords.map((k: string) => (
                          <Badge key={k} text={k} variant="default" />
                        ))}
                      </View>
                    </Card>

                    <Card style={{ marginTop: 16, backgroundColor: '#FFFBEB', borderColor: '#FCD34D', borderWidth: 1 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <IconSymbol name="clock.fill" size={20} color={Colors.light.warning} />
                            <ThemedText type="defaultSemiBold" style={{ marginLeft: 8 }}>Auto-Escalation Policy</ThemedText>
                        </View>
                        <ThemedText style={{ marginTop: 8, fontSize: 12 }}>
                            This concern will be sent to the Class Teacher first. 
                            If no action is taken within <ThemedText style={{ fontWeight: 'bold' }}>24 hours</ThemedText>, 
                            it will be automatically escalated to the School Admin.
                        </ThemedText>
                    </Card>

                    <View style={styles.actionRow}>
                      <Button title="Edit" variant="outline" onPress={() => setStep(1)} style={{ flex: 1, marginRight: 8 }} />
                      <Button title="Submit Concern" onPress={handleSubmit} style={{ flex: 1, marginLeft: 8 }} />
                    </View>
                  </View>
                )}
              </View>
            )}
          </View>
        )}
      </ScrollView>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  content: {
    padding: 20,
  },
  studentSelector: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  studentChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#eee',
  },
  studentChipActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  inputContainer: {
      position: 'relative',
  },
  correctionBadge: {
      position: 'absolute',
      bottom: 8,
      right: 8,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fff',
      padding: 4,
      borderRadius: 4,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
  },
  charCount: {
    textAlign: 'right',
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  attachmentContainer: {
    marginTop: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#eee',
    borderStyle: 'dashed',
    borderRadius: 8,
    alignItems: 'center',
  },
  anonymousRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
  },
  analyzingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  resultCard: {
    padding: 20,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 24,
  },
});
