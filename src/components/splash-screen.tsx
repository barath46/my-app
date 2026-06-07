import { Center } from '@/components/ui/center';
import { Spinner } from '@/components/ui/spinner';

export function SplashScreen() {
  return (
    <Center className="flex-1 bg-background-0">
      <Spinner size="large" />
    </Center>
  );
}
