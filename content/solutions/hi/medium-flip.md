---
id: 4179
title: Flip
lang: hi
level: medium
tags: object-keys
origin: ghaiklor
---

## चुनौती

`just-flip-object` का टाइप बनाएँ। उदाहरण:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

नेस्टेड ऑब्जेक्ट और ऐसे मान जो ऑब्जेक्ट की कुंजी नहीं बन सकते, जैसे ऐरे, का समर्थन करने की ज़रूरत नहीं है

## हल

बुनियादी ब्लॉक से शुरू करते हैं और वही ऑब्जेक्ट बनाते हैं, लेकिन मान की जगह ख़ुद कुंजी लौटाते हैं।

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

अब [“as” सिंटैक्स](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) से बने हुए टाइप की कुंजियों को उनके मानों से बदलते हैं:

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

हमारे सहायक टाइप `AllowedTypes` में वे सभी टाइप होने चाहिए जो ऑब्जेक्ट की कुंजी बन सकते हैं। टेस्ट देखने पर पता चलता है कि string, number और boolean कुंजी बन सकते हैं।

```ts
type AllowedTypes = string | number | boolean;
```

ध्यान दें, यह अब भी सभी टेस्ट पास नहीं करता। वजह यह है कि ऑब्जेक्ट की कुंजियाँ केवल स्ट्रिंग टाइप की हो सकती हैं। इसलिए कुंजियों को स्ट्रिंग में बदलना है।

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
