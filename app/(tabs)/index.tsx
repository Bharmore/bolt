import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { THEME, createStyles } from '../../src/config/theme';
import { fetchDashboardStats } from '../../src/store/slices/dashboardSlice';
import StatCard from '../../src/components/common/StatCard';
import LoadingSpinner from '../../src/components/common/LoadingSpinner';
import ErrorMessage from '../../src/components/common/ErrorMessage';
import { Users, Shield, Trophy, Calendar, FileText, Activity, Globe, MapPin, ChartBar as BarChart3, ChevronRight } from 'lucide-react-native';

export default function DashboardScreen() {
  const dispatch = useDispatch();
  const { stats, loading, error } = useSelector(state => state.dashboard);
  const styles = createStyles();

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchDashboardStats());
  };

  const handleViewAnalytics = () => {
    // Navigate to analytics screen
    console.log('Navigate to analytics');
  };

  if (loading && Object.keys(stats).length === 0) {
    return <LoadingSpinner />;
  }

  if (error && Object.keys(stats).length === 0) {
    return <ErrorMessage message={error} onRetry={handleRefresh} />;
  }

  const statsConfig = [
    {
      key: 'activeUsers',
      title: 'Active Users',
      icon: Users,
      color: THEME.colors.users,
    },
    {
      key: 'admins',
      title: 'Admins',
      icon: Shield,
      color: THEME.colors.admins,
    },
    {
      key: 'teams',
      title: 'Teams',
      icon: Trophy,
      color: THEME.colors.teams,
    },
    {
      key: 'competitions',
      title: 'Competitions',
      icon: Calendar,
      color: THEME.colors.competitions,
    },
    {
      key: 'forms',
      title: 'Forms',
      icon: FileText,
      color: THEME.colors.forms,
    },
    {
      key: 'sports',
      title: 'Sports',
      icon: Activity,
      color: THEME.colors.sports,
    },
    {
      key: 'countries',
      title: 'Countries',
      icon: Globe,
      color: THEME.colors.countries,
    },
    {
      key: 'venues',
      title: 'Venues',
      icon: MapPin,
      color: THEME.colors.venues,
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={localStyles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            tintColor={THEME.colors.primary}
          />
        }
      >
        {/* Header */}
        <View style={localStyles.header}>
          <View>
            <Text style={[styles.heading, localStyles.title]}>
              Dashboard Overview
            </Text>
            <Text style={[styles.textSecondary, localStyles.subtitle]}>
              Monitor and manage your sports platform from a single view.
            </Text>
          </View>
          
          <TouchableOpacity
            style={localStyles.analyticsButton}
            onPress={handleViewAnalytics}
          >
            <BarChart3 color={THEME.colors.text} size={16} />
            <Text style={[styles.text, localStyles.analyticsText]}>
              View Analytics
            </Text>
            <ChevronRight color={THEME.colors.textSecondary} size={16} />
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={localStyles.statsGrid}>
          {statsConfig.map((config) => (
            <View key={config.key} style={localStyles.statCardContainer}>
              <StatCard
                title={config.title}
                value={stats[config.key] || 0}
                icon={config.icon}
                iconColor={config.color}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  scrollContent: {
    padding: THEME.spacing.lg,
    paddingBottom: THEME.spacing.xxl,
  },
  header: {
    marginBottom: THEME.spacing.xl,
  },
  title: {
    fontSize: THEME.fonts.sizes.xxxl,
    marginBottom: THEME.spacing.sm,
  },
  subtitle: {
    fontSize: THEME.fonts.sizes.md,
    lineHeight: 22,
    marginBottom: THEME.spacing.lg,
  },
  analyticsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.primary,
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md,
    borderRadius: THEME.borderRadius.sm,
    gap: THEME.spacing.sm,
    alignSelf: 'flex-start',
  },
  analyticsText: {
    fontWeight: '600',
  },
  statsGrid: {
    gap: THEME.spacing.md,
  },
  statCardContainer: {
    flex: 1,
  },
});