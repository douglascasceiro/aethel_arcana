import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProgressBar } from '@/components/progress-bar';
import { SpellbookCard } from '@/components/spellbook-card';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

const palette = {
  background: '#0A0A0F',
  card: '#18181F',
  border: '#26262F',
  primary: '#3B82F6',
  text: '#FFFFFF',
  textSecondary: '#8B8D98',
};

const user = {
  name: 'Alex',
  level: 4,
  rank: 'Mago Aprendiz',
  xp: 650,
  xpToNextLevel: 1000,
  mana: 80,
  manaMax: 100,
  streakDays: 5,
  totalPoints: 1240,
};

const dailyQuest = {
  title: 'Missão Diária: Termine 1 Lição',
  rewardXp: 50,
  lessonsCompleted: 1,
  lessonsTotal: 2,
};

const spellbooks = [
  {
    id: 'react-scripting',
    icon: 'code-slash-outline' as const,
    thumbnailColor: '#14321F',
    category: 'PROGRAMAÇÃO',
    categoryColor: '#3B82F6',
    timeLeft: '12min restantes',
    title: 'Script Arcano com React',
    nodesCompleted: 4,
    nodesTotal: 10,
  },
  {
    id: 'visual-design',
    icon: 'color-palette-outline' as const,
    thumbnailColor: '#3A2A14',
    category: 'DESIGN',
    categoryColor: '#3B82F6',
    timeLeft: '12min restantes',
    title: 'Design Visual Elemental',
    nodesCompleted: 2,
    nodesTotal: 8,
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  const questProgress = dailyQuest.lessonsCompleted / dailyQuest.lessonsTotal;
  const xpProgress = user.xp / user.xpToNextLevel;
  const manaProgress = user.mana / user.manaMax;

  return (
    <ScrollView
      style={styles.scrollView}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={require('@/assets/images/aethel-arcana-emblem.jpg')}
              style={styles.brandMark}
            />
            <View>
              <Text style={styles.welcomeLabel}>BEM-VINDO DE VOLTA</Text>
              <Text style={styles.userName}>{user.name}</Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <View style={[styles.badge, styles.trophyBadge]}>
              <Ionicons name="trophy" size={13} color="#4ADE80" />
              <Text style={[styles.badgeText, { color: '#4ADE80' }]}>{user.totalPoints}</Text>
            </View>
            <View style={[styles.badge, styles.streakBadge]}>
              <Ionicons name="flame" size={13} color="#F59E0B" />
              <Text style={[styles.badgeText, { color: '#F59E0B' }]}>{user.streakDays}</Text>
            </View>
            <Pressable hitSlop={8}>
              <Ionicons name="notifications-outline" size={20} color={palette.text} />
            </Pressable>
            <Pressable style={styles.avatar} onPress={() => router.push('/profile')} hitSlop={4}>
              <Ionicons name="person" size={18} color={palette.textSecondary} />
            </Pressable>
          </View>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statsXpSection}>
            <View style={styles.levelPill}>
              <Text style={styles.levelPillText}>Nív {user.level}</Text>
            </View>
            <View style={styles.xpInfo}>
              <View style={styles.xpLabelRow}>
                <Text style={styles.rankLabel} numberOfLines={1}>
                  {user.rank.toUpperCase()}
                </Text>
                <Text style={styles.xpValue} numberOfLines={1}>
                  {user.xp}/{user.xpToNextLevel} XP
                </Text>
              </View>
              <ProgressBar progress={xpProgress} color={palette.primary} height={6} />
            </View>
          </View>

          <View style={styles.statsRowDivider} />

          <View style={styles.statsSecondaryRow}>
            <View style={styles.statColumn}>
              <View style={styles.statValueRow}>
                <Ionicons name="flash" size={14} color={palette.primary} />
                <Text style={styles.statValue}>
                  {user.mana}/{user.manaMax}
                </Text>
              </View>
              <Text style={styles.statUnitLabel}>MANA</Text>
            </View>

            <View style={styles.statsDivider} />

            <View style={styles.statColumn}>
              <Text style={[styles.statValue, styles.streakValue]}>{user.streakDays} Dias</Text>
              <Text style={styles.statUnitLabel}>SEQUÊNCIA</Text>
            </View>
          </View>
        </View>

        <View style={styles.questCard}>
          <View style={styles.questHeaderRow}>
            <View style={styles.questLabelRow}>
              <Ionicons name="star" size={13} color="#C4B5FD" />
              <Text style={styles.questLabel}>MISSÃO DIÁRIA</Text>
            </View>
            <View style={styles.questRewardBadge}>
              <Text style={styles.questRewardText}>+{dailyQuest.rewardXp} XP</Text>
            </View>
          </View>

          <Text style={styles.questTitle}>{dailyQuest.title}</Text>

          <View style={styles.questProgressRow}>
            <Text style={styles.questProgressLabel}>{Math.round(questProgress * 100)}% Concluído</Text>
            <Text style={styles.questProgressLabel}>
              {dailyQuest.lessonsCompleted}/{dailyQuest.lessonsTotal} Lições
            </Text>
          </View>
          <ProgressBar
            progress={questProgress}
            color="#34D399"
            trackColor="rgba(0, 0, 0, 0.25)"
            height={8}
          />

          <Pressable style={styles.questButton} disabled={questProgress < 1}>
            <Text style={styles.questButtonText}>Terminar Lição para Resgatar</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Grimórios Ativos</Text>
          <Pressable style={styles.seeAllRow} hitSlop={8}>
            <Text style={styles.seeAllText}>Ver Todos</Text>
            <Ionicons name="chevron-forward" size={14} color={palette.primary} />
          </Pressable>
        </View>

        <View style={styles.spellbookList}>
          {spellbooks.map((book) => (
            <SpellbookCard
              key={book.id}
              icon={book.icon}
              thumbnailColor={book.thumbnailColor}
              category={book.category}
              categoryColor={book.categoryColor}
              timeLeft={book.timeLeft}
              title={book.title}
              progressLabel={`${book.nodesCompleted} de ${book.nodesTotal} nós concluídos`}
              percent={book.nodesCompleted / book.nodesTotal}
            />
          ))}
        </View>

        <Pressable style={styles.focusCard}>
          <View style={styles.focusIcon}>
            <Ionicons name="time" size={18} color={palette.text} />
          </View>
          <View style={styles.focusTextColumn}>
            <Text style={styles.focusTitle}>Iniciar Ritual de Foco</Text>
            <Text style={styles.focusSubtitle}>Aumenta a regeneração de Mana em 2x</Text>
          </View>
          <View style={styles.focusChevron}>
            <Ionicons name="chevron-forward" size={16} color={palette.text} />
          </View>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: palette.background,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  brandMark: {
    width: 40,
    height: 40,
    borderRadius: 12,
  },
  welcomeLabel: {
    color: palette.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  userName: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '700',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 999,
  },
  trophyBadge: {
    backgroundColor: 'rgba(74, 222, 128, 0.12)',
  },
  streakBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.12)',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsCard: {
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 16,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  statsXpSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  levelPill: {
    backgroundColor: palette.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  levelPillText: {
    color: palette.text,
    fontSize: 12,
    fontWeight: '700',
  },
  xpInfo: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  xpLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: Spacing.two,
  },
  rankLabel: {
    flexShrink: 1,
    color: palette.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  xpValue: {
    flexShrink: 0,
    color: palette.text,
    fontSize: 12,
    fontWeight: '700',
  },
  statUnitLabel: {
    color: palette.textSecondary,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.3,
    marginTop: 2,
  },
  statsRowDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: palette.border,
  },
  statsSecondaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsDivider: {
    width: StyleSheet.hairlineWidth,
    alignSelf: 'stretch',
    backgroundColor: palette.border,
  },
  statColumn: {
    flex: 1,
    alignItems: 'center',
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '700',
  },
  streakValue: {
    color: '#F59E0B',
  },
  questCard: {
    backgroundColor: '#3B2E7A',
    borderRadius: 18,
    padding: Spacing.four,
    gap: Spacing.two,
  },
  questHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  questLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  questLabel: {
    color: '#C4B5FD',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  questRewardBadge: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  questRewardText: {
    color: '#1A1206',
    fontSize: 11,
    fontWeight: '700',
  },
  questTitle: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '700',
  },
  questProgressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
    marginBottom: 4,
  },
  questProgressLabel: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 12,
    fontWeight: '600',
  },
  questButton: {
    marginTop: Spacing.two,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  questButtonText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
    fontWeight: '700',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '700',
  },
  seeAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllText: {
    color: palette.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  spellbookList: {
    gap: Spacing.four,
  },
  focusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 16,
    padding: Spacing.three,
  },
  focusIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusTextColumn: {
    flex: 1,
    gap: 2,
  },
  focusTitle: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '700',
  },
  focusSubtitle: {
    color: palette.textSecondary,
    fontSize: 12,
  },
  focusChevron: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
