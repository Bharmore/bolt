import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import * as Notifications from 'expo-notifications';
import { THEME, createStyles } from '../../src/config/theme';
import { 
  markAsRead, 
  markAllAsRead, 
  setPushToken,
  addNotification
} from '../../src/store/slices/notificationsSlice';
import { 
  Bell, 
  BellOff, 
  Trophy, 
  Zap, 
  Users, 
  CheckCheck
} from 'lucide-react-native';

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function NotificationsScreen() {
  const dispatch = useDispatch();
  const { notifications, unreadCount } = useSelector(state => state.notifications);
  const styles = createStyles();

  useEffect(() => {
    registerForPushNotificationsAsync();
    
    // Mock notifications for demo
    const mockNotifications = [
      {
        id: '1',
        title: 'Match Update',
        body: 'Arsenal vs Chelsea - Goal scored by Saka (45\')',
        type: 'match_event',
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 minutes ago
        read: false,
      },
      {
        id: '2',
        title: 'New Team Added',
        body: 'Manchester United has been added to the Premier League',
        type: 'team_update',
        timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
        read: false,
      },
      {
        id: '3',
        title: 'System Update',
        body: 'LiveScore Admin has been updated to version 2.1.0',
        type: 'system',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        read: true,
      },
    ];

    // Add mock notifications if none exist
    if (notifications.length === 0) {
      mockNotifications.forEach(notification => {
        dispatch(addNotification(notification));
      });
    }
  }, [dispatch, notifications.length]);

  const registerForPushNotificationsAsync = async () => {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      
      if (finalStatus !== 'granted') {
        alert('Failed to get push token for push notification!');
        return;
      }
      
      const token = (await Notifications.getExpoPushTokenAsync()).data;
      dispatch(setPushToken(token));
    } catch (error) {
      console.error('Error getting push token:', error);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'match_event':
        return <Trophy color={THEME.colors.success} size={20} />;
      case 'team_update':
        return <Users color={THEME.colors.secondary} size={20} />;
      case 'system':
        return <Zap color={THEME.colors.warning} size={20} />;
      default:
        return <Bell color={THEME.colors.primary} size={20} />;
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const handleNotificationPress = (notification) => {
    if (!notification.read) {
      dispatch(markAsRead(notification.id));
    }
  };

  const handleMarkAllAsRead = () => {
    dispatch(markAllAsRead());
  };

  const renderNotification = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.card,
        localStyles.notificationCard,
        !item.read && localStyles.unreadNotification
      ]}
      onPress={() => handleNotificationPress(item)}
    >
      <View style={localStyles.notificationHeader}>
        <View style={localStyles.iconContainer}>
          {getNotificationIcon(item.type)}
        </View>
        
        <View style={localStyles.notificationContent}>
          <Text style={[
            styles.text,
            localStyles.notificationTitle,
            !item.read && localStyles.unreadText
          ]}>
            {item.title}
          </Text>
          
          <Text style={[styles.textSecondary, localStyles.notificationBody]}>
            {item.body}
          </Text>
          
          <Text style={[styles.textSecondary, localStyles.timestamp]}>
            {formatTimestamp(item.timestamp)}
          </Text>
        </View>
        
        {!item.read && <View style={localStyles.unreadDot} />}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={localStyles.header}>
          <View>
            <Text style={[styles.heading, localStyles.title]}>Notifications</Text>
            {unreadCount > 0 && (
              <Text style={[styles.textSecondary, localStyles.unreadCount]}>
                {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
              </Text>
            )}
          </View>
          
          {unreadCount > 0 && (
            <TouchableOpacity
              style={localStyles.markAllButton}
              onPress={handleMarkAllAsRead}
            >
              <CheckCheck color={THEME.colors.primary} size={20} />
              <Text style={[styles.text, localStyles.markAllText]}>
                Mark all read
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Notifications List */}
        <FlatList
          data={notifications}
          renderItem={renderNotification}
          keyExtractor={(item) => item.id}
          contentContainerStyle={localStyles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={localStyles.emptyContainer}>
              <BellOff color={THEME.colors.textSecondary} size={48} />
              <Text style={[styles.text, localStyles.emptyTitle]}>
                No notifications
              </Text>
              <Text style={[styles.textSecondary, localStyles.emptyText]}>
                You're all caught up! Notifications will appear here.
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: THEME.spacing.lg,
    paddingBottom: THEME.spacing.md,
  },
  title: {
    fontSize: THEME.fonts.sizes.xxxl,
    marginBottom: THEME.spacing.xs,
  },
  unreadCount: {
    fontSize: THEME.fonts.sizes.sm,
  },
  markAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.xs,
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs,
  },
  markAllText: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.primary,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: THEME.spacing.lg,
    paddingBottom: THEME.spacing.xxl,
  },
  notificationCard: {
    marginBottom: THEME.spacing.md,
  },
  unreadNotification: {
    borderLeftWidth: 3,
    borderLeftColor: THEME.colors.primary,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: THEME.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: THEME.spacing.md,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: THEME.fonts.sizes.md,
    fontWeight: '600',
    marginBottom: THEME.spacing.xs,
  },
  unreadText: {
    color: THEME.colors.text,
  },
  notificationBody: {
    fontSize: THEME.fonts.sizes.sm,
    lineHeight: 18,
    marginBottom: THEME.spacing.xs,
  },
  timestamp: {
    fontSize: THEME.fonts.sizes.xs,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: THEME.colors.primary,
    marginTop: THEME.spacing.xs,
    marginLeft: THEME.spacing.sm,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: THEME.spacing.xxl * 2,
  },
  emptyTitle: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: '600',
    marginTop: THEME.spacing.lg,
    marginBottom: THEME.spacing.sm,
  },
  emptyText: {
    fontSize: THEME.fonts.sizes.md,
    textAlign: 'center',
    paddingHorizontal: THEME.spacing.lg,
  },
});