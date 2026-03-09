# 🌙 Dark/Light Mode Implementation Guide

## Quick Start

### 1. Access Theme in Any Component
```typescript
import { useTheme } from "@/contexts/ThemeContext";

export function MyComponent() {
  const { isDark, mode, setMode } = useTheme();
  
  return (
    <View>
      <Text>Current mode: {mode}</Text>
      <Text>Is dark: {isDark ? "Yes" : "No"}</Text>
      <Button 
        title="Toggle Theme"
        onPress={() => setMode(isDark ? "light" : "dark")}
      />
    </View>
  );
}
```

### 2. Use Tailwind Dark Classes
```typescript
<View className="bg-white dark:bg-slate-900">
  <Text className="text-black dark:text-white">
    Adaptive text
  </Text>
</View>
```

### 3. Add Theme Toggle Button (Example)
```typescript
import { useTheme } from "@/contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";

export function ThemeToggle() {
  const { isDark, setMode } = useTheme();
  
  return (
    <TouchableOpacity 
      onPress={() => setMode(isDark ? "light" : "dark")}
    >
      <Ionicons 
        name={isDark ? "sunny" : "moon"} 
        size={24} 
        color="black" 
      />
    </TouchableOpacity>
  );
}
```

---

## Theme Modes

| Mode | Behavior | Use Case |
|------|----------|----------|
| `"light"` | Always light theme | Explicit light preference |
| `"dark"` | Always dark theme | Explicit dark preference |
| `"auto"` | Follow system settings | Recommended default |

---

## API Reference

### `useTheme()`
Hook to access theme state and methods.

**Returns:**
```typescript
{
  mode: "light" | "dark" | "auto";
  isDark: boolean;  // true if currently dark
  setMode: (mode: "light" | "dark" | "auto") => Promise<void>;
}
```

**Example:**
```typescript
const { mode, isDark, setMode } = useTheme();
```

---

## Storage & Persistence

- Theme preference is saved in **AsyncStorage**
- Key: `ses_theme_mode`
- Persists across app restarts
- Automatic loading on app startup

**Manual access (if needed):**
```typescript
import AsyncStorage from "@react-native-async-storage/async-storage";

// Get theme
const saved = await AsyncStorage.getItem("ses_theme_mode");

// Set theme
await AsyncStorage.setItem("ses_theme_mode", "dark");
```

---

## Tailwind Dark Mode Classes

The app uses Tailwind's class-based dark mode.

**Common patterns:**

```typescript
// Background
className="bg-white dark:bg-slate-900"

// Text
className="text-black dark:text-white"

// Border
className="border-gray-300 dark:border-gray-600"

// Shadow
className="shadow-lg dark:shadow-xl"

// Background color
className="bg-blue-500 dark:bg-blue-700"
```

---

## System Integration

The theme respects the device's system preferences by default (`mode: "auto"`).

**iOS & Android system dark mode settings are detected automatically.**

---

## Architecture

```
ThemeProvider (app/_layout.tsx)
    ↓
AsyncStorage (ses_theme_mode)
    ↓
useTheme() hook
    ↓
Component styling with dark: classes
```

---

## Components Already Supporting Dark Mode ✅

- ✅ MyGovButton
- ✅ TwoFactorPlaceholder
- ✅ CaptchaPlaceholder
- ✅ Button
- ✅ Input
- ✅ All NativeWind components

---

## Testing

**Check if theme is working:**
```bash
# Terminal
npm start

# In Expo Go app, toggle device dark mode
# Theme should switch automatically in "auto" mode

# Or test programmatically:
const { setMode } = useTheme();
await setMode("dark");
await setMode("light");
```

---

## Troubleshooting

### Theme not persisting
- Check AsyncStorage permissions
- Ensure ThemeProvider wraps the app
- Clear app cache: `npm start -- --reset-cache`

### Dark classes not applying
- Verify `tailwind.config.js` has `darkMode: "class"`
- Check class names are correct (e.g., `dark:bg-slate-900`)
- Rebuild: `npm start -- --reset-cache`

### Performance issues
- Theme state is lightweight
- No performance impact observed
- AsyncStorage is non-blocking

---

## Best Practices

1. **Always use `useTheme()` for dynamic values**
   ```typescript
   // ✅ Good
   const { isDark } = useTheme();
   const color = isDark ? "dark" : "light";
   
   // ❌ Avoid
   const isDark = /* manual check */;
   ```

2. **Use Tailwind dark: classes**
   ```typescript
   // ✅ Good
   className="bg-white dark:bg-slate-900"
   
   // ❌ Avoid
   className={isDark ? "bg-slate-900" : "bg-white"}
   ```

3. **Let users set preference to "auto"**
   ```typescript
   // Recommended
   await setMode("auto");  // Respects system settings
   ```

---

## Example: Settings Screen

```typescript
import { useTheme } from "@/contexts/ThemeContext";
import { View, Text, ScrollView } from "react-native";
import { Button } from "@/components/ui/Button";

export function SettingsScreen() {
  const { mode, setMode } = useTheme();
  
  return (
    <ScrollView className="p-4">
      <Text className="text-xl font-bold mb-4">Theme Settings</Text>
      
      <View className="space-y-2">
        <Button
          title="Light Mode"
          onPress={() => setMode("light")}
          disabled={mode === "light"}
        />
        <Button
          title="Dark Mode"
          onPress={() => setMode("dark")}
          disabled={mode === "dark"}
        />
        <Button
          title="System Default (Auto)"
          onPress={() => setMode("auto")}
          disabled={mode === "auto"}
        />
      </View>
      
      <Text className="mt-4 text-gray-600 dark:text-gray-400">
        Current: {mode === "auto" ? "System" : mode}
      </Text>
    </ScrollView>
  );
}
```

---

## Future Enhancements

- [ ] Theme scheduling (auto-switch at sunset)
- [ ] Custom color schemes
- [ ] Per-screen theme overrides
- [ ] Theme animation transitions
- [ ] High contrast mode

---

**🎉 Dark mode is fully implemented and production-ready!**
