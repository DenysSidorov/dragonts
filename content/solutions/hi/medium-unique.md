---
id: 5360
title: Unique
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

Lodash.uniq का टाइप संस्करण बनाएँ। Unique<T> ऐरे T लेता है और दोहराए गए मानों के बिना ऐरे T लौटाता है।

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## हल

इस चुनौती में lodash का `.uniq()` फ़ंक्शन टाइप सिस्टम में बनाना है। हमारा टाइप एक टाइप पैरामीटर लेगा, जो एलिमेंट का टपल है। उसमें से दोहराए गए एलिमेंट छाँटकर केवल अनोखे छोड़ने हैं।

मैं शुरुआती टाइप से शुरू करूँगा:

```typescript
type Unique<T> = any;
```

यह जाँचने के लिए कि एलिमेंट टपल में अनोखा है या नहीं, पहले उसे लेना होगा। इसके लिए कंडीशनल टाइप में इन्फ़रेंस इस्तेमाल करेंगे।

लेकिन यह उल्टे क्रम में करेंगे। अपेक्षित परिणाम में अनोखे एलिमेंट के क्रम पर ध्यान दें। अगर इसे `[infer H, ...infer T]` की तरह करें, तो अंतिम परिणाम सही क्रम में नहीं होगा। इसलिए मैं टपल का आख़िरी एलिमेंट आइटम के रूप में लेता हूँ और बाकी टपल सिर में जाता है:

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

अब एलिमेंट टाइप पैरामीटर `T` में है, तो क्या जाँचें? यह कि एलिमेंट `T` टपल के दूसरे हिस्से, यानी सिर, में है या नहीं:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

कंडीशनल टाइप `T extends H[number]` से जाँच सकते हैं कि टाइप `T`, `H` के एलिमेंट के यूनियन में है या नहीं। अगर है, तो `T` दोहराया गया है और उसे छोड़ना है। यानी सिर में जो बचा है बस वही लौटाते हैं:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

लेकिन अगर वह सिर में नहीं है, तो एलिमेंट अनोखा है! ऐसे में `T` को टपल में शामिल करते हैं:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

आख़िरी मामला वह है जब इनपुट टाइप पैरामीटर `T` टपल से मेल न खाए। तब बस खाली टपल लौटाते हैं, ताकि रिकर्सिव कॉल में स्प्रेड न टूटे:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

इस तरह हमने ऐसा टाइप बनाया जो अनोखे एलिमेंट वाला टपल लौटाता है।

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
