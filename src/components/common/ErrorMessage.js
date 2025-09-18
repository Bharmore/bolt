import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { THEME, createStyles } from '../../config/theme';
import { TriangleAlert as AlertTriangle, RefreshCw } from 'lucide-react-native';

const ErrorMessage = ({ 
  message = 'Something went wrong', 
  onRetry, 
  style 
}) => {
  const styles = createStyles();
  
  return (
    <View style={[localStyles.container, style]}>
      <AlertTriangle 
        color={THEME.colors.error} 
        size={48} 
        style={localStyles.icon} 
      />
      <Text style={[styles.text, localStyles.message]}>
        {message}
      </Text>
      {onRetry && (
        <TouchableOpacity 
          style={[styles.button, localStyles.retryButton]}
          onPress={onRetry}
        >
          <RefreshCw color={THEME.colors.text} size={16} />
          <Text style={[styles.buttonText, localStyles.retryText]}>
            Try Again
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: THEME.spacing.lg,
    backgroundColor: THEME.colors.background,
  },
  icon: {
    marginBottom: THEME.spacing.md,
  },
  message: {
    textAlign: 'center',
    marginBottom: THEME.spacing.lg,
    color: THEME.colors.textSecondary,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
    backgroundColor: THEME.colors.surface,
  },
  retryText: {
    marginLeft: THEME.spacing.sm,
  },
});

export default ErrorMessage;