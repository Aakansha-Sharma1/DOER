
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Logo } from '@/components/ui/Logo';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const { signIn, isLoading } = useAuth();
  const router = useRouter();
  const [role, setRole] = useState<'parent' | 'teacher' | 'admin'>('parent');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Basic validation
    signIn(role);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Logo size={80} />
            <ThemedText type="title" style={styles.appName}>DOER</ThemedText>
            <ThemedText style={styles.subtitle}>Deliver, Optimize, Expand, Reach</ThemedText>
          </View>

          <View style={styles.formContainer}>
            <ThemedText type="subtitle" style={{ marginBottom: 20, textAlign: 'center' }}>Welcome Back</ThemedText>
            
            <View style={styles.roleSelector}>
              {(['parent', 'teacher', 'admin'] as const).map((r) => (
                <TouchableOpacity
                  key={r}
                  style={[
                    styles.roleButton,
                    role === r && styles.roleButtonActive,
                    { borderColor: role === r ? Colors.light.accent : Colors.light.border }
                  ]}
                  onPress={() => setRole(r)}
                >
                  <ThemedText style={{ 
                    color: role === r ? Colors.light.accent : Colors.light.textSecondary,
                    fontWeight: role === r ? 'bold' : 'normal',
                    textTransform: 'capitalize'
                  }}>
                    {r}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>

            <Input
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <Input
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <View style={styles.forgotContainer}>
              <TouchableOpacity>
                <ThemedText style={{ color: Colors.light.textSecondary, fontSize: 14 }}>Remember me</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity>
                <ThemedText style={{ color: Colors.light.accent, fontSize: 14 }}>Forgot Password?</ThemedText>
              </TouchableOpacity>
            </View>

            <Button 
              title="Log In" 
              onPress={handleLogin} 
              loading={isLoading}
              style={{ marginTop: 20 }}
            />

            <View style={styles.signupContainer}>
              <ThemedText>Don't have an account? </ThemedText>
              <Link href="/signup" asChild>
                <TouchableOpacity>
                  <ThemedText type="link" style={{ color: Colors.light.accent }}>Sign Up</ThemedText>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  appName: {
    fontSize: 32,
    marginTop: 12,
    textAlign: 'center',
  },
  subtitle: {
    color: Colors.light.textSecondary,
  },
  formContainer: {
    width: '100%',
  },
  roleSelector: {
    flexDirection: 'row',
    marginBottom: 24,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 4,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  roleButtonActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  forgotContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
});
