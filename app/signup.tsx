
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Logo } from '@/components/ui/Logo';
import { Colors } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function SignupScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'parent' | 'teacher'>('parent');

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Submit
      router.replace('/login');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            {/* Simple chevron substitute via text to avoid icon mismatch */}
            <ThemedText style={{ fontSize: 18 }}>{'<'}</ThemedText>
          </TouchableOpacity>
          <ThemedText type="subtitle">Create Account</ThemedText>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(step / 3) * 100}%` }]} />
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {step === 1 && (
            <View>
              <ThemedText type="heading" style={{ marginBottom: 8 }}>Choose your role</ThemedText>
              <ThemedText style={{ marginBottom: 24, color: Colors.light.textSecondary }}>
                Are you a parent or a teacher?
              </ThemedText>

              <TouchableOpacity 
                style={[styles.roleCard, role === 'parent' && styles.roleCardActive]}
                onPress={() => setRole('parent')}
              >
                <Logo size={32} />
                <View style={{ marginLeft: 16 }}>
                  <ThemedText type="defaultSemiBold">Parent</ThemedText>
                  <ThemedText style={{ fontSize: 12, color: Colors.light.textSecondary }}>I want to monitor my child's progress</ThemedText>
                </View>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.roleCard, role === 'teacher' && styles.roleCardActive]}
                onPress={() => setRole('teacher')}
              >
                <Logo size={32} />
                <View style={{ marginLeft: 16 }}>
                  <ThemedText type="defaultSemiBold">Teacher</ThemedText>
                  <ThemedText style={{ fontSize: 12, color: Colors.light.textSecondary }}>I want to manage my class and concerns</ThemedText>
                </View>
              </TouchableOpacity>
            </View>
          )}

          {step === 2 && (
            <View>
              <ThemedText type="heading" style={{ marginBottom: 8 }}>Basic Info</ThemedText>
              <ThemedText style={{ marginBottom: 24, color: Colors.light.textSecondary }}>
                Tell us a bit about yourself
              </ThemedText>

              <Input label="Full Name" placeholder="John Doe" autoCorrectionHint={true} />
              <Input label="Email Address" placeholder="john@example.com" keyboardType="email-address" />
              <Input label="Phone Number" placeholder="+1 234 567 8900" keyboardType="phone-pad" />
            </View>
          )}

          {step === 3 && (
            <View>
              <ThemedText type="heading" style={{ marginBottom: 8 }}>Security</ThemedText>
              <ThemedText style={{ marginBottom: 24, color: Colors.light.textSecondary }}>
                Secure your account
              </ThemedText>

              <Input label="Password" placeholder="Minimum 8 characters" secureTextEntry />
              <Input label="Confirm Password" placeholder="Re-enter password" secureTextEntry />
              
              <View style={styles.otpContainer}>
                <ThemedText style={{ fontSize: 12, color: Colors.light.textSecondary }}>
                  We will send an OTP to your email for verification after signup.
                </ThemedText>
              </View>
            </View>
          )}
        </ScrollView>

        <View style={styles.footer}>
          <Button title={step === 3 ? "Create Account" : "Continue"} onPress={handleNext} />
        </View>
      </KeyboardAvoidingView>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#eee',
    marginBottom: 0,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.light.accent,
  },
  content: {
    padding: 24,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 12,
    marginBottom: 16,
  },
  roleCardActive: {
    borderColor: Colors.light.accent,
    backgroundColor: 'rgba(107, 159, 62, 0.05)',
  },
  otpContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
});
