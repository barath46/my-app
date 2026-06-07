import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import Constants from 'expo-constants';
import Pushwoosh from 'pushwoosh-react-native-plugin';

import { AuthStatus, useAuth } from '@/contexts/AuthContext';
import { useGlobal } from '@/contexts/GlobalContext';

export function PushwooshScripts() {
  const pushwooshAppId = Constants.expoConfig?.extra?.pushwooshAppId;
  const appName = Constants.expoConfig?.name;
  const appVersion = Constants.expoConfig?.version;

  const { status: authStatus } = useAuth();
  const { currentUser } = useGlobal();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!pushwooshAppId) {
      return;
    }

    Pushwoosh.init({ pw_appid: pushwooshAppId }, () => {
      setIsInitialized(true);
      Pushwoosh.register();

      Pushwoosh.setTags({
        app_name: appName ?? '',
        app_version: appVersion ?? '',
        platform: Platform.OS,
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pushwooshAppId]);

  useEffect(() => {
    if (!isInitialized || authStatus === AuthStatus.Initial) {
      return;
    }

    if (authStatus === AuthStatus.Authenticated) {
      if (!currentUser?.id) {
        return;
      }

      Pushwoosh.setUserId(currentUser.id);
      Pushwoosh.setTags({ is_logged_in: true });
      return;
    }

    Pushwoosh.setTags({ is_logged_in: false });
    Pushwoosh.getHwid((hwid) => {
      Pushwoosh.setUserId(hwid);
    });
  }, [authStatus, isInitialized, currentUser]);

  return null;
}
