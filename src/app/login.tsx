import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';

const palette = {
  background: '#0A0A0F',
  card: '#18181F',
  border: '#26262F',
  primary: '#3B82F6',
  text: '#FFFFFF',
  textSecondary: '#8B8D98',
  placeholder: '#5B5D68',
};

type AuthMode = 'login' | 'signup';

export default function LoginScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <SafeAreaView style={styles.safeArea}>
          <Pressable
            style={styles.closeButton}
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
            hitSlop={8}>
            <Ionicons name="close" size={22} color={palette.textSecondary} />
          </Pressable>

          <View style={styles.emblemGlow}>
            <Image
              source={require('@/assets/images/aethel-arcana-emblem.jpg')}
              style={styles.emblem}
            />
          </View>

          <Text style={styles.title}>Bem-vindo de volta, Mago</Text>
          <Text style={styles.subtitle}>
            Digite suas credenciais para acessar seus feitiços e continuar sua maestria.
          </Text>

          <View style={styles.segmentedControl}>
            <Pressable
              style={[styles.segment, mode === 'login' && styles.segmentActive]}
              onPress={() => setMode('login')}>
              <Text style={[styles.segmentText, mode === 'login' && styles.segmentTextActive]}>
                Entrar
              </Text>
            </Pressable>
            <Pressable
              style={[styles.segment, mode === 'signup' && styles.segmentActive]}
              onPress={() => setMode('signup')}>
              <Text style={[styles.segmentText, mode === 'signup' && styles.segmentTextActive]}>
                Cadastrar
              </Text>
            </Pressable>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Endereço de E-mail</Text>
            <View style={styles.input}>
              <Ionicons name="mail-outline" size={18} color={palette.textSecondary} />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="aprendiz@arcano.com"
                placeholderTextColor={palette.placeholder}
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.inputText}
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Frase-Chave Secreta</Text>
            <View style={styles.input}>
              <Ionicons name="key-outline" size={18} color={palette.textSecondary} />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••••"
                placeholderTextColor={palette.placeholder}
                secureTextEntry={!showPassword}
                style={styles.inputText}
              />
              <Pressable onPress={() => setShowPassword((prev) => !prev)} hitSlop={8}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={18}
                  color={palette.textSecondary}
                />
              </Pressable>
            </View>
          </View>

          <Pressable style={styles.forgotPassword}>
            <Text style={styles.link}>Esqueceu a senha?</Text>
          </Pressable>

          <Pressable
            style={styles.primaryButton}
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
            <Text style={styles.primaryButtonText}>Iniciar Jornada</Text>
            <Ionicons name="chevron-forward" size={18} color={palette.text} />
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OU CONTINUE COM</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.socialRow}>
            <Pressable style={styles.socialButton}>
              <Ionicons name="logo-google" size={18} color={palette.text} />
              <Text style={styles.socialButtonText}>Google</Text>
            </Pressable>
            <Pressable style={styles.socialButton}>
              <Ionicons name="logo-apple" size={20} color={palette.text} />
              <Text style={styles.socialButtonText}>Apple</Text>
            </Pressable>
          </View>

          <View style={styles.secureBadge}>
            <Ionicons name="shield-checkmark-outline" size={13} color={palette.textSecondary} />
            <Text style={styles.secureBadgeText}>PORTAL MÁGICO SEGURO</Text>
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Não tem uma conta? </Text>
            <Pressable onPress={() => setMode('signup')}>
              <Text style={styles.link}>Cadastre-se</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: palette.background,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
  },
  safeArea: {
    width: '100%',
    maxWidth: 420,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    paddingBottom: Spacing.five,
    alignItems: 'center',
  },
  closeButton: {
    alignSelf: 'flex-end',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: palette.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  emblemGlow: {
    width: 128,
    height: 128,
    borderRadius: 64,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.four,
    shadowColor: palette.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.55,
    shadowRadius: 24,
    elevation: 12,
  },
  emblem: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.4)',
  },
  title: {
    color: palette.text,
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    color: palette.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: Spacing.two,
    marginBottom: Spacing.four,
    maxWidth: 300,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: palette.card,
    borderRadius: 14,
    padding: 4,
    width: '100%',
    marginBottom: Spacing.four,
  },
  segment: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  segmentActive: {
    backgroundColor: palette.primary,
  },
  segmentText: {
    color: palette.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: palette.text,
  },
  field: {
    width: '100%',
    marginBottom: Spacing.three,
  },
  label: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: Spacing.two,
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 14,
    paddingHorizontal: Spacing.three,
    height: 50,
  },
  inputText: {
    flex: 1,
    color: palette.text,
    fontSize: 15,
    height: '100%',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: Spacing.four,
  },
  link: {
    color: palette.primary,
    fontSize: 13,
    fontWeight: '600',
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
    marginBottom: Spacing.five,
  },
  primaryButtonText: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '700',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    width: '100%',
    marginBottom: Spacing.four,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: palette.border,
  },
  dividerText: {
    color: palette.textSecondary,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  socialRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    width: '100%',
    marginBottom: Spacing.four,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 14,
    height: 48,
  },
  socialButtonText: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '600',
  },
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    backgroundColor: palette.card,
    borderRadius: 999,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    marginBottom: Spacing.three,
  },
  secureBadgeText: {
    color: palette.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  footerRow: {
    flexDirection: 'row',
  },
  footerText: {
    color: palette.textSecondary,
    fontSize: 13,
  },
});
