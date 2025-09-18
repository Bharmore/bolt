import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useUser, useAuth } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { THEME, createStyles } from '../../src/config/theme';
import { User, Mail, Shield, LogOut, Settings, CircleHelp as HelpCircle, CreditCard as Edit } from 'lucide-react-native';

export default function ProfileScreen() {
  const { user } = useUser();
  const { signOut } = useAuth();
  const router = useRouter();
  const styles = createStyles();

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: () => signOut()
        },
      ]
    );
  };

  const handleEditProfile = () => {
    // Navigate to edit profile screen
    console.log('Edit profile');
  };

  const profileItems = [
    {
      icon: Settings,
      title: 'Settings',
      onPress: () => console.log('Settings'),
    },
    {
      icon: HelpCircle,
      title: 'Help & Support',
      onPress: () => console.log('Help'),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={localStyles.header}>
          <Text style={[styles.heading, localStyles.title]}>Profile</Text>
        </View>

        {/* User Info Card */}
        <View style={[styles.card, localStyles.userCard]}>
          <View style={localStyles.avatarContainer}>
            <View style={localStyles.avatar}>
              <User color={THEME.colors.text} size={32} />
            </View>
            <TouchableOpacity 
              style={localStyles.editButton}
              onPress={handleEditProfile}
            >
              <Edit color={THEME.colors.text} size={16} />
            </TouchableOpacity>
          </View>
          
          <View style={localStyles.userInfo}>
            <Text style={[styles.text, localStyles.userName]}>
              {user?.firstName} {user?.lastName}
            </Text>
            
            <View style={localStyles.userDetail}>
              <Mail color={THEME.colors.textSecondary} size={16} />
              <Text style={[styles.textSecondary, localStyles.userEmail]}>
                {user?.emailAddresses?.[0]?.emailAddress}
              </Text>
            </View>
            
            <View style={localStyles.userDetail}>
              <Shield color={THEME.colors.secondary} size={16} />
              <Text style={[styles.text, localStyles.roleText]}>
                Admin
              </Text>
            </View>
          </View>
        </View>

        {/* Profile Options */}
        <View style={localStyles.optionsContainer}>
          {profileItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <TouchableOpacity
                key={index}
                style={[styles.card, localStyles.optionItem]}
                onPress={item.onPress}
              >
                <View style={localStyles.optionLeft}>
                  <IconComponent color={THEME.colors.textSecondary} size={20} />
                  <Text style={[styles.text, localStyles.optionText]}>
                    {item.title}
                  </Text>
                </View>
                <Text style={styles.textSecondary}>›</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity
          style={[styles.button, localStyles.signOutButton]}
          onPress={handleSignOut}
        >
          <LogOut color={THEME.colors.text} size={20} />
          <Text style={[styles.buttonText, localStyles.signOutText]}>
            Sign Out
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  header: {
    padding: THEME.spacing.lg,
    paddingBottom: THEME.spacing.md,
  },
  title: {
    fontSize: THEME.fonts.sizes.xxxl,
  },
  userCard: {
    margin: THEME.spacing.lg,
    marginTop: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: THEME.spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: THEME.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: THEME.colors.border,
  },
  editButton: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: THEME.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: THEME.fonts.sizes.xl,
    fontWeight: 'bold',
    marginBottom: THEME.spacing.sm,
  },
  userDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
    marginBottom: THEME.spacing.xs,
  },
  userEmail: {
    fontSize: THEME.fonts.sizes.sm,
  },
  roleText: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.secondary,
    fontWeight: '600',
  },
  optionsContainer: {
    margin: THEME.spacing.lg,
    marginTop: 0,
    gap: THEME.spacing.sm,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: THEME.spacing.lg,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.md,
  },
  optionText: {
    fontSize: THEME.fonts.sizes.md,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
    backgroundColor: THEME.colors.error,
    margin: THEME.spacing.lg,
    marginTop: 'auto',
  },
  signOutText: {
    fontWeight: '600',
  },
});