---
id: 3062
title: Shift
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

`Array.shift` का टाइप संस्करण बनाएँ

उदाहरण के लिए

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## हल

टपल के साथ काम करने वाली एक और चुनौती। यहाँ टपल की शुरुआत का एलिमेंट और “दूसरा” हिस्सा, यानी पूँछ, अलग करने हैं। शुरुआती टाइप से शुरू करते हैं:

```typescript
type Shift<T> = any;
```

टपल का पहला एलिमेंट और बाकी पाने के लिए कंडीशनल टाइप में इन्फ़रेंस इस्तेमाल कर सकते हैं:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

पहले एलिमेंट का नाम `_` है, क्योंकि हमें उससे मतलब नहीं। मतलब बाकी टपल से है, जो ठीक वही shift किया हुआ टपल है। इसलिए उसे कंडीशनल टाइप की सत्य वाली शाखा से लौटाते हैं:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

जब टाइप पैरामीटर `T` सिर और पूँछ के पैटर्न से मेल न खाए, तो खाली टपल लौटाएँ, क्योंकि shift करने को कुछ है ही नहीं:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
