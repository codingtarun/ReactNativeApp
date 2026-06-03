# Flexbox Cheat Sheet for React Native

## The Big Picture

In React Native, **every `<View>` is a flex container by default**. Unlike the web (where default is horizontal), React Native stacks things **vertically** by default.

Think of Flexbox like **organizing books on a shelf**:
- Which direction do the books go? → `flexDirection`
- How are they spaced along the shelf? → `justifyContent`
- How are they aligned top-to-bottom? → `alignItems`

---

## 1. `flexDirection` — Which Way Is the Line?

Decides if items line up horizontally (row) or vertically (column).

```tsx
<View style={{ flexDirection: 'column' }}>   // Default in RN! Stack top-to-bottom
<View style={{ flexDirection: 'row' }}>      // Side-by-side
```

| Value | What It Does |
|-------|--------------|
| `column` | Stack vertically (top to bottom) ← **DEFAULT** |
| `row` | Stack horizontally (left to right) |
| `column-reverse` | Stack bottom to top |
| `row-reverse` | Stack right to left |

> **Pro Tip:** In web CSS, default is `row`. In React Native, default is `column`!

---

## 2. `justifyContent` — Spacing Along the Line

Controls spacing in the **main direction** (the direction of `flexDirection`).

```tsx
<View style={{ flexDirection: 'row', justifyContent: 'center' }}>
```

| Value | Visual |
|-------|--------|
| `flex-start` | Pack at the start (top/left) |
| `center` | Pack in the middle |
| `flex-end` | Pack at the end (bottom/right) |
| `space-between` | First at start, last at end, rest evenly spaced |
| `space-around` | Equal space around every item |
| `space-evenly` | Equal space between AND around items |

---

## 3. `alignItems` — Spacing Across the Line

Controls alignment on the **opposite direction** (perpendicular to `flexDirection`).

```tsx
<View style={{ flexDirection: 'row', alignItems: 'center' }}>
```

| Value | What It Does |
|-------|--------------|
| `flex-start` | Align to the top (or left for columns) |
| `center` | Align to the middle |
| `flex-end` | Align to the bottom (or right for columns) |
| `stretch` | Stretch to fill the space ← **DEFAULT** |
| `baseline` | Align by text baseline |

---

## 4. `flex` — The Hunger Number

Tells a child: *"How much of the leftover space do you want?"*

```tsx
<View style={{ flex: 1 }}>   // Give me ALL leftover space!
<View style={{ flex: 2 }}>   // Give me TWICE as much as flex:1!
<View style={{ flex: 0 }}>   // I only need my natural size
```

**Classic Pattern — Full Screen Layout:**

```tsx
<View style={{ flex: 1 }}>
  <View style={{ flex: 1, backgroundColor: 'red' }} />
  <View style={{ flex: 1, backgroundColor: 'blue' }} />
</View>
```

Both children get `flex: 1`, so they split space equally (50/50)!

---

## 5. `alignSelf` — The Rebel Child

One child can override the parent's `alignItems` just for itself.

```tsx
<View style={{ alignItems: 'flex-start' }}>
  <Text>I'm at the top</Text>
  <Text style={{ alignSelf: 'flex-end' }}>I'm at the bottom!</Text>
</View>
```

---

## 6. `flexWrap` — When Items Don't Fit

By default, items squeeze into one line. `wrap` lets them flow to the next line.

```tsx
<View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
```

---

## 7. `position` — Breaking the Queue

| Value | What It Does |
|-------|--------------|
| `relative` | Normal position, but you can nudge it |
| `absolute` | Breaks out of the line! Positioned relative to parent |

```tsx
<View style={{ position: 'relative', top: 10, left: 20 }} />
<View style={{ position: 'absolute', top: 0, right: 0 }} />
```

> For `absolute` to work properly, the parent should have `position: 'relative'`.

---

## The Ultimate Cheat Sheet

```tsx
<View style={{
  flex: 1,
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  flexWrap: 'nowrap',
}}>
```

---

## Common Beginner Patterns

### Center Something on Screen
```tsx
<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
  <Text>Dead Center!</Text>
</View>
```

### Header + Content + Footer
```tsx
<View style={{ flex: 1 }}>
  <View style={{ height: 60 }} />     {/* Header */}
  <View style={{ flex: 1 }} />        {/* Content fills rest */}
  <View style={{ height: 60 }} />     {/* Footer */}
</View>
```

### Two Buttons Side-by-Side
```tsx
<View style={{ flexDirection: 'row' }}>
  <View style={{ flex: 1, marginRight: 8 }} />
  <View style={{ flex: 1, marginLeft: 8 }} />
</View>
```

---

## React Native vs Web

| Feature | Web CSS | React Native |
|---------|---------|--------------|
| Default direction | `row` | `column` |
| Everything is flex? | No | Yes |
| `flex: 1` | `1 1 0%` | `1 1 0` |
| `position: fixed` | Supported | ❌ Not supported |
| Percentage widths | Supported | Use `flex` instead |
