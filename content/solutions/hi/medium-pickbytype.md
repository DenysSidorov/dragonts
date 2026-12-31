---
id: 2595
title: PickByType
lang: hi
level: medium
tags: object
origin: ghaiklor
---

## चुनौती

`T` से वे प्रॉपर्टी चुनें जिनका टाइप `U` में असाइन हो सकता है।

उदाहरण के लिए

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```

## हल

इस चुनौती में ऑब्जेक्ट पर चलकर केवल वे फ़ील्ड रखने हैं जिन्हें `U` में असाइन किया जा सके। ज़ाहिर है कि मैप्ड टाइप से शुरू करना है।

तो ऐसा ऑब्जेक्ट बनाने से शुरू करते हैं जो `T` की सभी कुंजियाँ कॉपी करे:

```typescript
type PickByType<T, U> = { [P in keyof T]: T[P] };
```

पहले `T` की सभी कुंजियाँ लीं और उन पर चले। हर बार TypeScript कुंजी को टाइप `P` में रखेगा। कुंजी होने पर लुकअप टाइप `T[P]` से मान का टाइप मिलता है।

अब चलते समय फ़िल्टर लगाने से केवल वे मिलेंगे जिन्हें `U` में असाइन किया जा सके। यहाँ “फ़िल्टर” से मेरा मतलब कुंजियों की रीमैपिंग है। रीमैपिंग लगाकर जाँच सकते हैं कि कुंजी वही है जो चाहिए:

```typescript
type PickByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

`as` शब्द पर ध्यान दें, यह कुंजी की रीमैपिंग की शुरुआत बताता है। इसके बाद मान का टाइप जाँचने के लिए कंडीशनल टाइप लिख सकते हैं। अगर मान के टाइप को टाइप `U` में असाइन किया जा सकता है, तो कुंजी को बिना बदले लौटाएँगे। लेकिन अगर `U` में असाइन नहीं हो सकता, तो `never` रहने देते हैं:

```typescript
type PickByType<T, U> = { [P in keyof T as T[P] extends U ? P : never]: T[P] };
```

इस तरह हमने ऐसा टाइप बनाया जो मान के टाइप के आधार पर कुंजियाँ छाँटता है।

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
