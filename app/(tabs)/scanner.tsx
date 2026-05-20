import { Audio } from 'expo-av';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { Camera, CheckCircle2, Mic, Sparkles, X } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { GlassCard } from '@/components/GlassCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScannerActionCard } from '@/components/ScannerActionCard';
import { Waveform } from '@/components/Waveform';
import { palette, radii, spacing } from '@/constants/theme';
import { useAppNutrition } from '@/contexts/AppNutritionContext';
import { analyzeFoodPhoto, analyzeVoiceMeal, AIFoodEstimate } from '@/services/aiNutrition';
import { FoodLog } from '@/types/nutrition';

export default function ScannerScreen() {
  const { addFoodLog } = useAppNutrition();
  const cameraRef = useRef<CameraView>(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [estimate, setEstimate] = useState<AIFoodEstimate | null>(null);
  const [estimateSource, setEstimateSource] = useState<FoodLog['source']>('voice');

  async function handleVoicePress() {
    if (recording) {
      const uri = recording.getURI();
      await recording.stopAndUnloadAsync();
      setRecording(null);

      if (uri) {
        setEstimate(await analyzeVoiceMeal(uri));
        setEstimateSource('voice');
      }
      return;
    }

    const permission = await Audio.requestPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Microphone required', 'Enable microphone access to log meals by voice.');
      return;
    }

    await Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });
    const { recording: nextRecording } = await Audio.Recording.createAsync(
      Audio.RecordingOptionsPresets.HIGH_QUALITY,
    );
    setRecording(nextRecording);
  }

  async function handleCameraPress() {
    if (!cameraPermission?.granted) {
      const permission = await requestCameraPermission();
      if (!permission.granted) {
        Alert.alert('Camera required', 'Enable camera access to scan your meals.');
        return;
      }
    }
    setCameraOpen(true);
  }

  async function handleTakePhoto() {
    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.8 });
    setCameraOpen(false);

    if (photo?.uri) {
      setEstimate(await analyzeFoodPhoto(photo.uri));
      setEstimateSource('photo');
    }
  }

  function handleConfirmEstimate() {
    if (!estimate) {
      return;
    }

    addFoodLog(estimate, estimateSource);
    setEstimate(null);
    router.replace('/(tabs)');
  }

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>AI Scanner</Text>
        <Text style={styles.title}>Log food without typing.</Text>
        <Text style={styles.subtitle}>Speak naturally or snap your plate. Confirm once the AI estimate looks right.</Text>
      </View>

      {cameraOpen ? (
        <GlassCard style={styles.cameraCard}>
          <CameraView ref={cameraRef} facing="back" style={styles.camera} />
          <View style={styles.cameraActions}>
            <PrimaryButton onPress={handleTakePhoto} style={styles.flexButton}>
              Analyze photo
            </PrimaryButton>
            <PrimaryButton onPress={() => setCameraOpen(false)} style={styles.closeButton}>
              <X color="#08100A" size={22} />
            </PrimaryButton>
          </View>
        </GlassCard>
      ) : (
        <>
          <Animated.View entering={FadeInDown.duration(650)}>
            <ScannerActionCard
              accent={palette.neon}
              icon={Mic}
              onPress={handleVoicePress}
              subtitle={recording ? 'Listening... tap again to finish and analyze.' : 'Say “I ate 2 scrambled eggs and an avocado toast”.'}
              title={recording ? 'Recording' : 'Tap to Speak'}
            />
            {recording ? <Waveform /> : null}
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(120).duration(650)}>
            <ScannerActionCard
              accent={palette.violet}
              icon={Camera}
              onPress={handleCameraPress}
              subtitle="Open the camera, capture your plate, and receive calories plus macros."
              title="Snap Food"
            />
          </Animated.View>
        </>
      )}

      {estimate ? (
        <Animated.View entering={FadeInDown.duration(500)}>
          <GlassCard style={styles.estimateCard}>
            <View style={styles.estimateHeader}>
              <Sparkles color={palette.neon} size={22} />
              <Text style={styles.estimateTitle}>AI estimate ready</Text>
            </View>
            <Text style={styles.foodName}>{estimate.name}</Text>
            <Text style={styles.calories}>{estimate.calories} kcal</Text>
            <Text style={styles.macroLine}>
              P {estimate.macros.protein}g · C {estimate.macros.carbs}g · F {estimate.macros.fats}g ·{' '}
              {Math.round(estimate.confidence * 100)}% confidence
            </Text>
            <PrimaryButton onPress={handleConfirmEstimate}>
              <View style={styles.confirmContent}>
                <CheckCircle2 color="#08100A" size={20} />
                <Text style={styles.confirmText}>Confirm log</Text>
              </View>
            </PrimaryButton>
          </GlassCard>
        </Animated.View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  calories: {
    color: palette.neon,
    fontSize: 44,
    fontWeight: '900',
    letterSpacing: -1.2,
  },
  camera: {
    borderRadius: radii.lg,
    height: 420,
    overflow: 'hidden',
    width: '100%',
  },
  cameraActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cameraCard: {
    gap: spacing.md,
  },
  closeButton: {
    flex: 0,
    minHeight: 58,
    width: 64,
  },
  confirmContent: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  confirmText: {
    color: '#08100A',
    fontSize: 17,
    fontWeight: '900',
  },
  content: {
    backgroundColor: palette.background,
    gap: spacing.lg,
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    paddingTop: spacing.xl,
  },
  estimateCard: {
    gap: spacing.md,
  },
  estimateHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  estimateTitle: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '900',
  },
  eyebrow: {
    color: palette.neon,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  flexButton: {
    flex: 1,
  },
  foodName: {
    color: palette.text,
    fontSize: 23,
    fontWeight: '900',
  },
  header: {
    gap: spacing.sm,
  },
  macroLine: {
    color: palette.muted,
    fontSize: 14,
    fontWeight: '700',
  },
  subtitle: {
    color: palette.muted,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  title: {
    color: palette.text,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1.1,
  },
});
