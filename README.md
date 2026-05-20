# NutriVibe AI

Premium Expo Router app for AI-assisted calorie tracking and healthy weight loss. The UI is intentionally dark, iOS-like, and English-only.

## Create the project from Windows

Run these commands in PowerShell or Windows Terminal:

```powershell
npx create-expo-app@latest NutriVibeAI --template tabs --yes --no-agents-md
cd NutriVibeAI
npx expo install expo-camera expo-av expo-image expo-haptics react-native-reanimated react-native-svg
npm install lucide-react-native
npm install -g eas-cli
eas login
eas build:configure
```

Optional local checks:

```powershell
npm run typecheck
npx expo start
```

iOS cloud build without a Mac:

```powershell
eas build --platform ios --profile production
```

## Current structure

```text
app/
  index.tsx              # Onboarding with calorie/TDEE planner
  (tabs)/
    index.tsx            # Dashboard
    scanner.tsx          # AI voice/photo logging shell
    analytics.tsx        # Weekly calories and weight charts
components/              # Reusable premium UI pieces
constants/theme.ts       # Dark palette, spacing, radii
data/demoNutrition.ts    # Demo food logs and chart data
services/
  caloriePlanner.ts      # TDEE, deficit, macro target calculation
  aiNutrition.ts         # AI integration boundary
types/nutrition.ts       # Shared nutrition types
```

## AI integration note

Do not put OpenAI, Gemini, or other AI provider keys inside the mobile app. Send audio/photo files to a secure backend, call Whisper/GPT or Gemini there, then return a nutrition estimate for one-tap confirmation.
