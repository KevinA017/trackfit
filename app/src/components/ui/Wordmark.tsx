import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/use-colors';

type WordmarkProps = {
  size?: number;
};

export function Wordmark({ size = 32 }: WordmarkProps) {
  const colors = useColors();
  return (
    <View style={[styles.container, { backgroundColor: colors.primary, borderRadius: size * 0.25 }]}>
      <Text
        style={[styles.text, { fontSize: size, lineHeight: size * 1.2, color: colors.onPrimary }]}
        accessibilityRole="text"
        accessibilityLabel="TrackFit"
      >
        Track<Text style={{ color: colors.onPrimary }}>Fit</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '700',
  },
});
