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
import { useSignUp } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { THEME, createStyles } from '../../src/config/theme';
import { UserPlus, Eye, EyeOff } from 'lucide-react-native';
import LoadingSpinner from '../../src/components/common/LoadingSpinner';

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();
  const styles = createStyles();

  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSignUpPress = async () => {
    if (!isLoaded) return;

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters long');
      return;
    }

    setLoading(true);
    try {
      const result = await signUp.create({
        emailAddress,
        password,
        firstName,
        lastName,
      });

      await setActive({ session: result.createdSessionId });
      router.replace('/(tabs)');
    } catch (err) {
      Alert.alert('Error', err.errors?.[0]?.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  const navigateToSignIn = () => {
    router.push('/(auth)/login');
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const isFormValid = emailAddress && password && confirmPassword && firstName && lastName;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={localStyles.container}>
        <View style={localStyles.header}>
          <UserPlus color={THEME.colors.primary} size={48} />
          <Text style={[styles.heading, localStyles.title]}>
            Create Account
          </Text>
          <Text style={[styles.textSecondary, localStyles.subtitle]}>
            Join the LiveScore Admin platform
          </Text>
        </View>

        <View style={localStyles.form}>
          <View style={localStyles.row}>
            <View style={[localStyles.inputContainer, localStyles.halfWidth]}>
              <Text style={[styles.text, localStyles.label]}>First Name</Text>
              <TextInput
                style={[styles.text, localStyles.input]}
                value={firstName}
                onChangeText={setFirstName}
                placeholder="First name"
                placeholderTextColor={THEME.colors.textSecondary}
                autoCapitalize="words"
              />
            </View>
            <View style={[localStyles.inputContainer, localStyles.halfWidth]}>
              <Text style={[styles.text, localStyles.label]}>Last Name</Text>
              <TextInput
                style={[styles.text, localStyles.input]}
                value={lastName}
                onChangeText={setLastName}
                placeholder="Last name"
                placeholderTextColor={THEME.colors.textSecondary}
                autoCapitalize="words"
              />
            </View>
          </View>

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
          </View>

          <View style={localStyles.inputContainer}>
            <Text style={[styles.text, localStyles.label]}>Password</Text>
            <View style={localStyles.passwordContainer}>
              <TextInput
                style={[styles.text, localStyles.passwordInput]}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor={THEME.colors.textSecondary}
                secureTextEntry={!showPassword}
                autoComplete="password"
              />
              <TouchableOpacity
                style={localStyles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff color={THEME.colors.textSecondary} size={20} />
                ) : (
                  <Eye color={THEME.colors.textSecondary} size={20} />
                )}
              </TouchableOpacity>
            </View>
          </View>

          <View style={localStyles.inputContainer}>
            <Text style={[styles.text, localStyles.label]}>Confirm Password</Text>
            <View style={localStyles.passwordContainer}>
              <TextInput
                style={[styles.text, localStyles.passwordInput]}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm your password"
                placeholderTextColor={THEME.colors.textSecondary}
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                style={localStyles.eyeButton}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff color={THEME.colors.textSecondary} size={20} />
                ) : (
                  <Eye color={THEME.colors.textSecondary} size={20} />
                )}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.button, 
              localStyles.signUpButton,
              !isFormValid && localStyles.disabledButton
            ]}
            onPress={onSignUpPress}
            disabled={!isFormValid}
          >
            <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={localStyles.signInContainer}
            onPress={navigateToSignIn}
          >
            <Text style={styles.textSecondary}>
              Already have an account?{' '}
              <Text style={{ color: THEME.colors.primary }}>Sign in</Text>
            </Text>
          </TouchableOpacity>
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
    marginBottom: THEME.spacing.xl,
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
    gap: THEME.spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
  },
  halfWidth: {
    flex: 1,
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
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  passwordInput: {
    flex: 1,
    padding: THEME.spacing.md,
  },
  eyeButton: {
    padding: THEME.spacing.md,
  },
  signUpButton: {
    marginTop: THEME.spacing.md,
  },
  disabledButton: {
    opacity: 0.5,
  },
  signInContainer: {
    alignItems: 'center',
    marginTop: THEME.spacing.md,
  },
});