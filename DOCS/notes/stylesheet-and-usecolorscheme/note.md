# StyleSheet & useColorScheme

## 1. StyleSheet

### Simple Analogy
Imagine you're painting a room. Instead of running to the store every time you need a color, you **prepare a palette first** with all your colors and brush sizes. `StyleSheet` is exactly that — a **style palette** where you define all your colors, sizes, and spacing in one place, then just "point" to them when needed.

### Why Not Inline Styles?
You *can* write styles directly like `style={{ color: 'red', fontSize: 20 }}`, but it gets messy fast. `StyleSheet` keeps things clean, reusable, and React Native optimizes it behind the scenes for better performance.

### Example

```tsx
import { View, Text, StyleSheet } from 'react-native';

function MyComponent() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello Student!</Text>
      <Text style={styles.subtitle}>Welcome to React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
});
```

### Key Points
- Define `StyleSheet.create()` below your component (or in a separate file)
- Access styles like `styles.container` — it's just an object
- Use camelCase instead of kebab-case (`backgroundColor` not `background-color`)

---

## 2. useColorScheme

### Simple Analogy
Your phone has a **light switch** in settings — either Light Mode or Dark Mode. `useColorScheme` is like **peeking at that switch** to see which mode the user prefers. Then you can change your app's colors to match!

### What It Returns
- `'light'` — user wants bright backgrounds, dark text
- `'dark'` — user wants dark backgrounds, light text
- `null` — phone hasn't decided yet (rare)

### Example

```tsx
import { View, Text, StyleSheet, useColorScheme } from 'react-native';

function ThemedCard() {
  const colorScheme = useColorScheme(); // 'light' or 'dark'
  const isDark = colorScheme === 'dark';

  return (
    <View style={[styles.card, { backgroundColor: isDark ? '#1c1c1e' : '#ffffff' }]}>
      <Text style={{ color: isDark ? '#ffffff' : '#000000' }}>
        This text adapts to your phone theme!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 12,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
```

---

## 3. Both Together — Complete Example

```tsx
import { View, Text, StyleSheet, useColorScheme } from 'react-native';

const LightTheme = {
  background: '#ffffff',
  text: '#000000',
  primary: '#007AFF',
};

const DarkTheme = {
  background: '#000000',
  text: '#ffffff',
  primary: '#0A84FF',
};

function App() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? DarkTheme : LightTheme;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>
        Theme-Aware App
      </Text>
      <Text style={{ color: colors.primary }}>
        My phone is in {colorScheme ?? 'unknown'} mode
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
```

---

## Quick Cheat Sheet

| Topic | One-Line Summary |
|-------|------------------|
| `StyleSheet.create()` | A toolbox to organize all your styles in one place |
| `useColorScheme()` | A sensor that reads if the phone is in Light or Dark mode |
| Combining both | Keep separate color palettes and swap them based on `useColorScheme` |
