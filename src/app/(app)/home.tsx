import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useAuth } from '@/contexts/AuthContext';
import { useGlobal } from '@/contexts/GlobalContext';

export default function HomeScreen() {
  const { signOut } = useAuth();
  const { currentUser } = useGlobal();

  return (
    <VStack className="flex-1 items-center justify-center gap-4 p-6">
      <Text size="2xl" bold>
        Home
      </Text>
      {currentUser && (
        <VStack className="items-center gap-1">
          <Text size="md">{currentUser.name}</Text>
          <Text size="sm" className="text-typography-500">
            {currentUser.email}
          </Text>
        </VStack>
      )}
      <Button onPress={signOut} variant="outline" size="md">
        <ButtonText>Sign Out</ButtonText>
      </Button>
    </VStack>
  );
}
