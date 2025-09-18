import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { THEME, createStyles } from '../../src/config/theme';
import { fetchMatches, setFilters } from '../../src/store/slices/matchesSlice';
import LoadingSpinner from '../../src/components/common/LoadingSpinner';
import ErrorMessage from '../../src/components/common/ErrorMessage';
import { Clock, Play, CircleCheck as CheckCircle, Filter, Calendar, MapPin } from 'lucide-react-native';

export default function MatchesScreen() {
  const dispatch = useDispatch();
  const { matches, loading, error, filters } = useSelector(state => state.matches);
  const styles = createStyles();

  useEffect(() => {
    dispatch(fetchMatches(filters));
  }, [dispatch, filters]);

  const handleRefresh = () => {
    dispatch(fetchMatches(filters));
  };

  const handleFilterChange = (key, value) => {
    dispatch(setFilters({ [key]: value }));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'live':
        return <Play color={THEME.colors.success} size={16} />;
      case 'completed':
        return <CheckCircle color={THEME.colors.textSecondary} size={16} />;
      default:
        return <Clock color={THEME.colors.warning} size={16} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return THEME.colors.success;
      case 'completed':
        return THEME.colors.textSecondary;
      default:
        return THEME.colors.warning;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderMatch = ({ item }) => (
    <TouchableOpacity style={[styles.card, localStyles.matchCard]}>
      {/* Match Header */}
      <View style={localStyles.matchHeader}>
        <View style={localStyles.statusContainer}>
          {getStatusIcon(item.status)}
          <Text style={[
            styles.text, 
            localStyles.statusText, 
            { color: getStatusColor(item.status) }
          ]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
        
        <View style={localStyles.competitionContainer}>
          <Text style={[styles.textSecondary, localStyles.competitionText]}>
            {item.competition}
          </Text>
        </View>
      </View>

      {/* Teams and Score */}
      <View style={localStyles.teamsContainer}>
        <View style={localStyles.teamRow}>
          <Text style={[styles.text, localStyles.teamName]}>
            {item.homeTeam.name}
          </Text>
          <Text style={[styles.text, localStyles.score]}>
            {item.homeTeam.score || 0}
          </Text>
        </View>
        
        <View style={localStyles.separator} />
        
        <View style={localStyles.teamRow}>
          <Text style={[styles.text, localStyles.teamName]}>
            {item.awayTeam.name}
          </Text>
          <Text style={[styles.text, localStyles.score]}>
            {item.awayTeam.score || 0}
          </Text>
        </View>
      </View>

      {/* Match Details */}
      <View style={localStyles.matchDetails}>
        <View style={localStyles.detailItem}>
          <Calendar color={THEME.colors.textSecondary} size={14} />
          <Text style={[styles.textSecondary, localStyles.detailText]}>
            {formatDate(item.dateTime)}
          </Text>
        </View>
        
        {item.venue && (
          <View style={localStyles.detailItem}>
            <MapPin color={THEME.colors.textSecondary} size={14} />
            <Text style={[styles.textSecondary, localStyles.detailText]}>
              {item.venue}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderFilterButtons = () => (
    <View style={localStyles.filterContainer}>
      {['all', 'live', 'upcoming', 'completed'].map((status) => (
        <TouchableOpacity
          key={status}
          style={[
            localStyles.filterButton,
            filters.status === status && localStyles.activeFilter
          ]}
          onPress={() => handleFilterChange('status', status)}
        >
          <Text style={[
            styles.text,
            localStyles.filterText,
            filters.status === status && localStyles.activeFilterText
          ]}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (loading && matches.length === 0) {
    return <LoadingSpinner />;
  }

  if (error && matches.length === 0) {
    return <ErrorMessage message={error} onRetry={handleRefresh} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={localStyles.header}>
          <Text style={[styles.heading, localStyles.title]}>Matches</Text>
          {renderFilterButtons()}
        </View>

        {/* Matches List */}
        <FlatList
          data={matches}
          renderItem={renderMatch}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={localStyles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={handleRefresh}
              tintColor={THEME.colors.primary}
            />
          }
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={localStyles.emptyContainer}>
              <Text style={[styles.textSecondary, localStyles.emptyText]}>
                No matches found
              </Text>
            </View>
          }
        />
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
    marginBottom: THEME.spacing.lg,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
  },
  filterButton: {
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
    borderRadius: THEME.borderRadius.sm,
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  activeFilter: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  filterText: {
    fontSize: THEME.fonts.sizes.sm,
  },
  activeFilterText: {
    color: THEME.colors.text,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: THEME.spacing.lg,
    paddingBottom: THEME.spacing.xxl,
  },
  matchCard: {
    marginBottom: THEME.spacing.md,
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.md,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.xs,
  },
  statusText: {
    fontSize: THEME.fonts.sizes.xs,
    fontWeight: '700',
  },
  competitionContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  competitionText: {
    fontSize: THEME.fonts.sizes.sm,
  },
  teamsContainer: {
    marginBottom: THEME.spacing.md,
  },
  teamRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: THEME.spacing.sm,
  },
  teamName: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: '600',
    flex: 1,
  },
  score: {
    fontSize: THEME.fonts.sizes.xl,
    fontWeight: 'bold',
    color: THEME.colors.primary,
    minWidth: 40,
    textAlign: 'right',
  },
  separator: {
    height: 1,
    backgroundColor: THEME.colors.border,
    marginVertical: THEME.spacing.xs,
  },
  matchDetails: {
    flexDirection: 'row',
    gap: THEME.spacing.lg,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.xs,
  },
  detailText: {
    fontSize: THEME.fonts.sizes.sm,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: THEME.spacing.xxl,
  },
  emptyText: {
    fontSize: THEME.fonts.sizes.lg,
  },
});