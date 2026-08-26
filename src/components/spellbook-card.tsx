import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ProgressBar } from '@/components/progress-bar';
import { Spacing } from '@/constants/theme';

type SpellbookCardProps = {
  icon: keyof typeof Ionicons.glyphMap;
  thumbnailColor: string;
  category: string;
  categoryColor: string;
  timeLeft: string;
  title: string;
  progressLabel: string;
  percent: number;
  onPress?: () => void;
};

export function SpellbookCard({
  icon,
  thumbnailColor,
  category,
  categoryColor,
  timeLeft,
  title,
  progressLabel,
  percent,
  onPress,
}: SpellbookCardProps) {
  return (
    <View style={styles.card}>
      <View style={[styles.thumbnail, { backgroundColor: thumbnailColor }]}>
        <Ionicons name={icon} size={26} color="rgba(255, 255, 255, 0.9)" />
      </View>

      <View style={styles.content}>
        <View style={styles.metaRow}>
          <Text style={[styles.category, { color: categoryColor }]}>{category}</Text>
          <View style={styles.timeRow}>
            <Ionicons name="time-outline" size={12} color="#8B8D98" />
            <Text style={styles.timeText}>{timeLeft}</Text>
          </View>
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>

        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>{progressLabel}</Text>
          <Text style={styles.percentLabel}>{Math.round(percent * 100)}%</Text>
        </View>
        <ProgressBar progress={percent} color="#3B82F6" height={6} />
      </View>

      <Pressable style={styles.playButton} onPress={onPress} hitSlop={8}>
        <Ionicons name="play" size={16} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: Spacing.half,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    color: '#8B8D98',
    fontSize: 11,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
    marginBottom: 4,
  },
  progressLabel: {
    color: '#8B8D98',
    fontSize: 12,
  },
  percentLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E2A4A',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
