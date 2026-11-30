import { useColorScheme } from 'react-native';

import { palette } from '@/constants/tokens';

export function useColors() {
  const scheme = useColorScheme();
  return palette[scheme === 'dark' ? 'dark' : 'light'];
}
