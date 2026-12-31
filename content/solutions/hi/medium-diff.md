---
id: 645
title: Diff
lang: hi
level: medium
tags: object
origin: ghaiklor
---

## चुनौती

वह `Object` निकालें जो `O` और `O1` का अंतर हो

## हल

दिखता है कि इस चुनौती में ऑब्जेक्ट के साथ काम करना है। इसलिए बहुत संभव है कि मैप्ड टाइप काम आएँ।

ऐसे मैप्ड टाइप से शुरू करते हैं जिसमें हम दोनों ऑब्जेक्ट की प्रॉपर्टी के यूनियन पर चलते हैं। आख़िर अंतर निकालने से पहले दोनों ऑब्जेक्ट की सभी प्रॉपर्टी जमा करनी होंगी।

```typescript
type Diff<O, O1> = { [P in keyof O | keyof O1]: never };
```

प्रॉपर्टी पर चलते समय जाँचना है कि प्रॉपर्टी `O` में है या `O1` में। इसलिए यहाँ कंडीशनल टाइप जोड़ना है, जिससे पता चले कि मान का टाइप कहाँ से लेना है।

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

बढ़िया! हमारे पास ऐसा ऑब्जेक्ट है जिसमें दोनों ऑब्जेक्ट की सभी प्रॉपर्टी हैं। आख़िर में वे प्रॉपर्टी हटानी हैं जो दोनों में मौजूद हैं।

दोनों ऑब्जेक्ट में मौजूद सभी प्रॉपर्टी कैसे पाएँ? इंटरसेक्शन टाइप से! हम इंटरसेक्शन टाइप लेते हैं और उसे अपने मैप्ड टाइप `P` से हटा देते हैं।

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1 as Exclude<P, keyof O & keyof O1>]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping in Mapped Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
