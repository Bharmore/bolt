import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useSignIn } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { THEME, createStyles } from '../../src/config/theme';
import { LogIn } from 'lucide-react-native';
import LoadingSpinner from '../../src/components/common/LoadingSpinner';

export default function LoginScreen() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();
  const styles = createStyles();

  const [emailAddress, setEmailAddress] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingSignIn, setPendingSignIn] = useState<any>(null);

  // Step 1: Request OTP
  const onSendCode = async () => {
    if (!isLoaded) return;
    setLoading(true);

    try {
      const attempt = await signIn!.create({
        identifier: emailAddress,
        strategy: 'email_code',
      });
      setPendingSignIn(attempt); // Move to OTP step
    } catch (err: any) {
      Alert.alert('Error', err.errors?.[0]?.message || 'Failed to send code');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const onVerifyCode = async () => {
    if (!isLoaded || !pendingSignIn) return;
    setLoading(true);

    try {
      const attempt = await pendingSignIn.attemptFirstFactor({
        strategy: 'email_code',
        code: otpCode,
      });

      if (attempt.status === 'complete') {
        await setActive!({ session: attempt.createdSessionId });
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', 'Invalid or expired code');
      }
    } catch (err: any) {
      Alert.alert('Error', err.errors?.[0]?.message || 'Failed to verify code');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={localStyles.container}>
        <View style={localStyles.header}>
          <LogIn color={THEME.colors.primary} size={48} />
          <Text style={[styles.heading, localStyles.title]}>
            LiveScore Admin
          </Text>
          <Text style={[styles.textSecondary, localStyles.subtitle]}>
            Sign in to manage your sports platform
          </Text>
        </View>

        <View style={localStyles.form}>
          {!pendingSignIn ? (
            // Email Step
            <View style={localStyles.inputContainer}>
              <Text style={[styles.text, localStyles.label]}>Email</Text>
              <TextInput
                style={[styles.text, localStyles.input]}
                value={emailAddress}
                onChangeText={setEmailAddress}
                placeholder="Enter your email"
                placeholderTextColor={THEME.colors.textSecondary}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
              <TouchableOpacity
                style={[styles.button, localStyles.signInButton]}
                onPress={onSendCode}
                disabled={!emailAddress}
              >
                <Text style={styles.buttonText}>Send Code</Text>
              </TouchableOpacity>
            </View>
          ) : (
            // OTP Step
            <View style={localStyles.inputContainer}>
              <Text style={[styles.text, localStyles.label]}>
                Enter the code sent to your email
              </Text>
              <TextInput
                style={[styles.text, localStyles.input]}
                value={otpCode}
                onChangeText={setOtpCode}
                placeholder="123456"
                placeholderTextColor={THEME.colors.textSecondary}
                keyboardType="numeric"
              />
              <TouchableOpacity
                style={[styles.button, localStyles.signInButton]}
                onPress={onVerifyCode}
                disabled={!otpCode}
              >
                <Text style={styles.buttonText}>Verify Code</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: THEME.spacing.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: THEME.spacing.xxl,
  },
  title: {
    fontSize: THEME.fonts.sizes.xxxl,
    marginTop: THEME.spacing.md,
    marginBottom: THEME.spacing.sm,
  },
  subtitle: {
    textAlign: 'center',
    paddingHorizontal: THEME.spacing.lg,
  },
  form: {
    gap: THEME.spacing.lg,
  },
  inputContainer: {
    gap: THEME.spacing.sm,
  },
  label: {
    fontSize: THEME.fonts.sizes.sm,
    fontWeight: '600',
  },
  input: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.sm,
    padding: THEME.spacing.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  signInButton: {
    marginTop: THEME.spacing.md,
  },
});
