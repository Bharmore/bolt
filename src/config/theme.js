export const THEME = {
  colors: {
    background: '#000000',
    surface: '#1a1a1a',
    card: '#2a2a2a',
    primary: '#ff3b30',
    secondary: '#007aff',
    success: '#34c759',
    warning: '#ff9500',
    error: '#ff453a',
    text: '#ffffff',
    textSecondary: '#8e8e93',
    border: '#38383a',
    
    // Stat colors
    users: '#007aff',
    admins: '#ff453a',
    teams: '#34c759',
    competitions: '#ff9500',
    forms: '#af52de',
    sports: '#ff2d92',
    countries: '#5ac8fa',
    venues: '#32d74b',
  },
  fonts: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      xxl: 24,
      xxxl: 32,
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
  },
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};

export const createStyles = (theme = THEME) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  text: {
    color: theme.colors.text,
    fontSize: theme.fonts.sizes.md,
    fontFamily: theme.fonts.regular,
  },
  textSecondary: {
    color: theme.colors.textSecondary,
    fontSize: theme.fonts.sizes.sm,
    fontFamily: theme.fonts.regular,
  },
  heading: {
    color: theme.colors.text,
    fontSize: theme.fonts.sizes.xl,
    fontFamily: theme.fonts.bold,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.sm,
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.text,
    fontSize: theme.fonts.sizes.md,
    fontFamily: theme.fonts.medium,
    fontWeight: '600',
  },
});