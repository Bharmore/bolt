import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { THEME, createStyles } from '../../config/theme';

const StatCard = ({ 
  title, 
  value, 
  icon: IconComponent, 
  iconColor, 
  onPress,
  style 
}) => {
  const styles = createStyles();
  
  const CardComponent = onPress ? TouchableOpacity : View;
  
  return (
    <CardComponent 
      style={[styles.card, localStyles.statCard, style]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={localStyles.iconContainer}>
        {IconComponent && (
          <IconComponent 
            color={iconColor || THEME.colors.primary} 
            size={24} 
          />
        )}
      </View>
      
      <View style={localStyles.textContainer}>
        <Text style={[styles.text, localStyles.value]}>{value}</Text>
        <Text style={[styles.textSecondary, localStyles.title]}>{title}</Text>
      </View>
    </CardComponent>
  );
};

const localStyles = StyleSheet.create({
  statCard: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 80,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: THEME.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: THEME.spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  value: {
    fontSize: THEME.fonts.sizes.xxl,
    fontWeight: 'bold',
    marginBottom: THEME.spacing.xs,
  },
  title: {
    fontSize: THEME.fonts.sizes.sm,
    textTransform: 'capitalize',
  },
});

export default StatCard;