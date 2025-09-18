import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { THEME, createStyles } from '../../src/config/theme';
import { createEvent } from '../../src/store/slices/eventsSlice';
import { fetchMatches } from '../../src/store/slices/matchesSlice';
import LoadingSpinner from '../../src/components/common/LoadingSpinner';
import { 
  Zap, 
  Target, 
  CreditCard, 
  ArrowUpDown, 
  MessageSquare,
  Clock,
  Users,
  Trophy
} from 'lucide-react-native';

export default function EventsScreen() {
  const dispatch = useDispatch();
  const { submitting } = useSelector(state => state.events);
  const { matches } = useSelector(state => state.matches);
  const styles = createStyles();

  const [selectedEventType, setSelectedEventType] = useState(null);
  
  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      matchId: '',
      eventType: '',
      minute: '',
      playerId: '',
      description: '',
      additionalData: {},
    },
  });

  const eventType = watch('eventType');

  useEffect(() => {
    dispatch(fetchMatches({ status: 'live' }));
  }, [dispatch]);

  const eventTypes = [
    { key: 'goal', label: 'Goal', icon: Target, color: THEME.colors.success },
    { key: 'yellow_card', label: 'Yellow Card', icon: CreditCard, color: THEME.colors.warning },
    { key: 'red_card', label: 'Red Card', icon: CreditCard, color: THEME.colors.error },
    { key: 'substitution', label: 'Substitution', icon: ArrowUpDown, color: THEME.colors.secondary },
    { key: 'commentary', label: 'Commentary', icon: MessageSquare, color: THEME.colors.forms },
  ];

  const onSubmit = async (data) => {
    if (!data.matchId) {
      Alert.alert('Error', 'Please select a match');
      return;
    }

    if (!data.eventType) {
      Alert.alert('Error', 'Please select an event type');
      return;
    }

    try {
      await dispatch(createEvent({
        ...data,
        timestamp: new Date().toISOString(),
      })).unwrap();

      Alert.alert('Success', 'Event created successfully');
      reset();
      setSelectedEventType(null);
    } catch (error) {
      Alert.alert('Error', error || 'Failed to create event');
    }
  };

  const renderEventTypeButtons = () => (
    <View style={localStyles.eventTypeGrid}>
      {eventTypes.map((type) => {
        const IconComponent = type.icon;
        const isSelected = eventType === type.key;
        
        return (
          <TouchableOpacity
            key={type.key}
            style={[
              localStyles.eventTypeButton,
              isSelected && { backgroundColor: type.color }
            ]}
            onPress={() => {
              setValue('eventType', type.key);
              setSelectedEventType(type);
            }}
          >
            <IconComponent 
              color={isSelected ? THEME.colors.text : type.color} 
              size={24} 
            />
            <Text style={[
              styles.text,
              localStyles.eventTypeText,
              isSelected && { color: THEME.colors.text, fontWeight: '600' }
            ]}>
              {type.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  const renderMatchSelector = () => (
    <View style={localStyles.section}>
      <Text style={[styles.text, localStyles.sectionTitle]}>
        <Trophy color={THEME.colors.primary} size={16} />
        {' '}Select Match
      </Text>
      <Controller
        control={control}
        name="matchId"
        render={({ field: { onChange, value } }) => (
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={localStyles.matchSelector}
          >
            {matches.filter(match => match.status === 'live').map((match) => (
              <TouchableOpacity
                key={match.id}
                style={[
                  localStyles.matchOption,
                  value === match.id.toString() && localStyles.selectedMatch
                ]}
                onPress={() => onChange(match.id.toString())}
              >
                <Text style={[
                  styles.text,
                  localStyles.matchText,
                  value === match.id.toString() && { color: THEME.colors.text }
                ]}>
                  {match.homeTeam.name} vs {match.awayTeam.name}
                </Text>
                <Text style={[
                  styles.textSecondary,
                  localStyles.matchScore,
                  value === match.id.toString() && { color: THEME.colors.text }
                ]}>
                  {match.homeTeam.score || 0} - {match.awayTeam.score || 0}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      />
    </View>
  );

  const renderEventDetails = () => {
    if (!selectedEventType) return null;

    return (
      <View style={localStyles.section}>
        <Text style={[styles.text, localStyles.sectionTitle]}>
          <Zap color={selectedEventType.color} size={16} />
          {' '}Event Details
        </Text>

        {/* Minute */}
        <View style={localStyles.inputGroup}>
          <Text style={[styles.text, localStyles.inputLabel]}>
            <Clock color={THEME.colors.textSecondary} size={14} />
            {' '}Minute
          </Text>
          <Controller
            control={control}
            name="minute"
            rules={{ required: true, min: 1, max: 120 }}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <TextInput
                style={[
                  styles.text,
                  localStyles.input,
                  error && localStyles.inputError
                ]}
                value={value}
                onChangeText={onChange}
                placeholder="90"
                placeholderTextColor={THEME.colors.textSecondary}
                keyboardType="numeric"
              />
            )}
          />
        </View>

        {/* Player (for goals, cards, substitutions) */}
        {['goal', 'yellow_card', 'red_card', 'substitution'].includes(eventType) && (
          <View style={localStyles.inputGroup}>
            <Text style={[styles.text, localStyles.inputLabel]}>
              <Users color={THEME.colors.textSecondary} size={14} />
              {' '}Player
            </Text>
            <Controller
              control={control}
              name="playerId"
              rules={{ required: true }}
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <TextInput
                  style={[
                    styles.text,
                    localStyles.input,
                    error && localStyles.inputError
                  ]}
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter player name or ID"
                  placeholderTextColor={THEME.colors.textSecondary}
                />
              )}
            />
          </View>
        )}

        {/* Description */}
        <View style={localStyles.inputGroup}>
          <Text style={[styles.text, localStyles.inputLabel]}>Description</Text>
          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[
                  styles.text,
                  localStyles.textArea
                ]}
                value={value}
                onChangeText={onChange}
                placeholder={`Enter ${selectedEventType.label.toLowerCase()} details...`}
                placeholderTextColor={THEME.colors.textSecondary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            )}
          />
        </View>
      </View>
    );
  };

  if (submitting) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={localStyles.scrollContent}>
        {/* Header */}
        <View style={localStyles.header}>
          <Text style={[styles.heading, localStyles.title]}>Live Events</Text>
          <Text style={[styles.textSecondary, localStyles.subtitle]}>
            Create real-time events for live matches
          </Text>
        </View>

        {/* Event Type Selection */}
        <View style={localStyles.section}>
          <Text style={[styles.text, localStyles.sectionTitle]}>Event Type</Text>
          {renderEventTypeButtons()}
        </View>

        {/* Match Selection */}
        {renderMatchSelector()}

        {/* Event Details */}
        {renderEventDetails()}

        {/* Submit Button */}
        {selectedEventType && (
          <TouchableOpacity
            style={[
              styles.button,
              localStyles.submitButton,
              { backgroundColor: selectedEventType.color }
            ]}
            onPress={handleSubmit(onSubmit)}
            disabled={submitting}
          >
            <Zap color={THEME.colors.text} size={20} />
            <Text style={[styles.buttonText, localStyles.submitText]}>
              Create {selectedEventType.label}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  scrollContent: {
    paddingBottom: THEME.spacing.xxl,
  },
  header: {
    padding: THEME.spacing.lg,
    paddingBottom: 0,
  },
  title: {
    fontSize: THEME.fonts.sizes.xxxl,
    marginBottom: THEME.spacing.sm,
  },
  subtitle: {
    fontSize: THEME.fonts.sizes.md,
    lineHeight: 22,
  },
  section: {
    padding: THEME.spacing.lg,
  },
  sectionTitle: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: '600',
    marginBottom: THEME.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing.md,
  },
  eventTypeButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: THEME.colors.surface,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.md,
    alignItems: 'center',
    gap: THEME.spacing.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  eventTypeText: {
    fontSize: THEME.fonts.sizes.sm,
  },
  matchSelector: {
    marginTop: THEME.spacing.sm,
  },
  matchOption: {
    backgroundColor: THEME.colors.surface,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.sm,
    marginRight: THEME.spacing.sm,
    minWidth: 200,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  selectedMatch: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  matchText: {
    fontSize: THEME.fonts.sizes.sm,
    fontWeight: '600',
    marginBottom: THEME.spacing.xs,
  },
  matchScore: {
    fontSize: THEME.fonts.sizes.sm,
  },
  inputGroup: {
    marginBottom: THEME.spacing.lg,
  },
  inputLabel: {
    fontSize: THEME.fonts.sizes.sm,
    fontWeight: '600',
    marginBottom: THEME.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.sm,
    padding: THEME.spacing.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  inputError: {
    borderColor: THEME.colors.error,
  },
  textArea: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.sm,
    padding: THEME.spacing.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    minHeight: 80,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
    margin: THEME.spacing.lg,
    marginTop: 0,
  },
  submitText: {
    fontWeight: '600',
  },
});