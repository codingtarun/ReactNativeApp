# Multiple Styles in a `<Text>` Component

## The Trick: Use an Array!

Pass an **array** of styles inside the `style` prop. React Native reads them **left to right**, like layering clothes. The style on the **right** overrides the one on the **left** if they conflict.

## Basic Example

```tsx
<Text style={[styles.text, styles.bold, styles.red]}>
  Hello World!
</Text>
```

## Mix StyleSheet + Inline Styles

```tsx
<Text style={[styles.text, { color: 'purple', fontSize: 24 }]}>
  I'm purple and big!
</Text>
```

## Conditional Styles

Add a style only if a condition is true:

```tsx
<Text style={[
  styles.text,
  isActive && styles.activeText,
]}>
  Dynamic Style!
</Text>
```

## Dark Mode Use Case

Combine base text style with theme color:

```tsx
<Text style={[
  styles.text,
  { color: colors.text }
]}>
  This text changes with dark mode!
</Text>
```

## Golden Rule

> **Left to Right = Bottom to Top**  
> The style on the **right** overrides the style on the **left**.

```tsx
// fontSize will be 30, NOT 16!
<Text style={[{ fontSize: 16 }, { fontSize: 30 }]}>Big Text</Text>
```
