import { router } from 'expo-router';

import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export default function LandingScreen() {
  return (
    <VStack className="flex-1 items-center justify-center gap-6 p-6">
      <VStack className="items-center gap-2">
        <Text size="3xl" bold>
          Welcome
        </Text>
        <Text size="md" className="text-center text-typography-500">
          Your app description goes here.
        </Text>
      </VStack>

      <Button
        size="lg"
        className="w-full"
        onPress={() => router.push('/(auth)/login')}
      >
        <ButtonText>Login</ButtonText>
      </Button>
    </VStack>
  );
}
