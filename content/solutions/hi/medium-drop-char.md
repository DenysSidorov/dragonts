---
id: 2070
title: Drop Char
lang: hi
level: medium
tags: template-literal infer
origin: ghaiklor
---

## चुनौती

स्ट्रिंग से बताया गया अक्षर हटाएँ।

उदाहरण के लिए:

```ts
type Butterfly = DropChar<' b u t t e r f l y ! ', ' '> // 'butterfly!'
```

## हल

यह चुनौती हल करने के लिए टेम्पलेट लिटरल टाइप जानना ज़रूरी है। इनके बारे में TypeScript हैंडबुक में [और पढ़ सकते हैं](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)।

टेम्पलेट लिटरल टाइप से हम स्ट्रिंग के ज़रूरी हिस्से infer करके जाँच सकते हैं कि हिस्सा वही है जिसकी उम्मीद थी। सबसे सरल मामले से शुरू करते हैं: स्ट्रिंग का बायाँ और दायाँ हिस्सा infer करना। उनके बीच का विभाजक ख़ुद वही अक्षर है।

```typescript
type DropChar<S, C> = S extends `${infer L}${C}${infer R}` ? never : never;
```

ऐसे लिखने पर हमें कंपाइल त्रुटि “Type ‘C’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.“ मिलती है। जेनेरिक सीमा जोड़ने से यह ठीक हो जाएगी।

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? never
  : never;
```

अब साफ़ दिखता है कि हमारे पास सभी हिस्से और उनके बीच `C` वाला अक्षर है। चूँकि `C` को हटाना है, हम उसके बिना बायाँ और दायाँ हिस्सा लौटाते हैं।

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? `${L}${R}`
  : never;
```

इस तरह हमने स्ट्रिंग से एक अक्षर हटा दिया। बाकी को हटाने के लिए टाइप को रिकर्सिव रूप से बुलाकर उन्हें हटाते रहना है।

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : never;
```

हमने सभी मामले सँभाल लिए, सिवाय उसके जब खोजा जा रहा पैटर्न हो ही नहीं। तब हम आई हुई स्ट्रिंग को ही लौटा देते हैं।

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : S;
```

## संदर्भ

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
