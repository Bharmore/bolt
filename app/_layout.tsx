import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { ClerkProvider } from '@clerk/clerk-expo';
import { store } from '../src/store';
import { CONFIG } from '../src/config';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';

export default function RootLayout() {
  useFrameworkReady();

  return (
    <ClerkProvider publishableKey={CONFIG.CLERK_PUBLISHABLE_KEY}>
      <Provider store={store}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="light" backgroundColor="#000000" />
      </Provider>
    </ClerkProvider>
  );
}