import { ApolloAppProvider } from '@/apollo';
import { AppGate } from '@/components/app-gate';
import { GlobalScripts } from '@/components/global-scripts/global-scripts';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { AuthProvider } from '@/contexts/AuthContext';
import { GlobalProvider } from '@/contexts/GlobalContext';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import '@/global.css';

export default function RootLayout() {
  return (
    <KeyboardProvider>
      <GluestackUIProvider mode="dark">
        <ApolloAppProvider>
          <AuthProvider>
            <GlobalProvider>
              <SafeAreaProvider>
                <GlobalScripts />
                <AppGate />
              </SafeAreaProvider>
            </GlobalProvider>
          </AuthProvider>
        </ApolloAppProvider>
      </GluestackUIProvider>
    </KeyboardProvider>
  );
}
