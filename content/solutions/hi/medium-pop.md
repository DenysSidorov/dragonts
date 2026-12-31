---
id: 16
title: Pop
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

> इस चुनौती के लिए TypeScript 4.0 की सलाह दी जाती है

एक जेनेरिक `Pop<T>` बनाएँ, जो ऐरे `T` ले और आख़िरी एलिमेंट के बिना ऐरे लौटाए।

उदाहरण के लिए

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**अतिरिक्त**: क्या आप इसी तरह `Shift`, `Push` और `Unshift` भी बना सकते हैं?

## हल

ऐरे को दो हिस्सों में बाँटना है: सिर से आख़िरी एलिमेंट तक का सब कुछ, और ख़ुद आख़िरी एलिमेंट। फिर आख़िरी एलिमेंट हटाकर दूसरा हिस्सा लौटा सकते हैं।

इसके लिए [वैरिएडिक टपल टाइप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) इस्तेमाल कर सकते हैं। इन्हें [कंडीशनल टाइप में टाइप इन्फ़रेंस](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) के साथ मिलाकर ज़रूरी हिस्से infer कर सकते हैं:

```ts
type Pop<T extends any[]> = T extends [...infer H, infer T] ? H : never;
```

अगर `T` को ऐसे ऐरे के टाइप में असाइन किया जा सकता है जो दो हिस्सों में बँट सके, तो आख़िरी को छोड़कर सब कुछ लौटाते हैं, नहीं तो `never`।

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
