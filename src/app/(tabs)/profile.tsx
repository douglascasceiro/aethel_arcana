import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

const palette = {
  background: '#0A0A0F',
  card: '#18181F',
  border: '#26262F',
  primary: '#3B82F6',
  text: '#FFFFFF',
  textSecondary: '#8B8D98',
};

export default function ProfileScreen() {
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

  return (
    <ScrollView
      style={styles.scrollView}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <View style={styles.container}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={36} color={palette.textSecondary} />
          </View>
          <Text style={styles.guestLabel}>Convidado</Text>
          <Text style={styles.guestSubtitle}>
            Seu progresso está salvo apenas neste dispositivo.
          </Text>
        </View>

        <View style={styles.linkCard}>
          <View style={styles.linkIcon}>
            <Ionicons name="cloud-upload-outline" size={20} color={palette.text} />
          </View>
          <View style={styles.linkTextColumn}>
            <Text style={styles.linkTitle}>Vincular Conta</Text>
            <Text style={styles.linkSubtitle}>
              Salve seu progresso na nuvem e sincronize entre dispositivos.
            </Text>
          </View>
        </View>

        <Pressable style={styles.primaryButton} onPress={() => router.push('/login')}>
          <Text style={styles.primaryButtonText}>Entrar ou Criar Conta</Text>
          <Ionicons name="chevron-forward" size={18} color={palette.text} />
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
  avatarSection: {
    alignItems: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.four,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  guestLabel: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '700',
  },
  guestSubtitle: {
    color: palette.textSecondary,
    fontSize: 13,
    textAlign: 'center',
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 16,
    padding: Spacing.three,
  },
  linkIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkTextColumn: {
    flex: 1,
    gap: 2,
  },
  linkTitle: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '700',
  },
  linkSubtitle: {
    color: palette.textSecondary,
    fontSize: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    backgroundColor: palette.primary,
    borderRadius: 14,
    height: 52,
    width: '100%',
  },
  primaryButtonText: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '700',
  },
});
