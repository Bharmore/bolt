import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { THEME } from '../../config/theme';

const LoadingSpinner = ({ size = 'large', color = THEME.colors.primary, style }) => {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: THEME.colors.background,
  },
});

export default LoadingSpinner;