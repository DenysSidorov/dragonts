---
id: 15
title: Last of Array
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

> इस चुनौती के लिए TypeScript 4.0 की सलाह दी जाती है

एक जेनेरिक `Last<T>` बनाएँ, जो ऐरे `T` ले और उसका आख़िरी एलिमेंट लौटाए।

उदाहरण के लिए

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

## हल

ऐरे का आख़िरी एलिमेंट पाने के लिए सिर से शुरू करके आख़िरी एलिमेंट मिलने तक सभी एलिमेंट लेने होते हैं। यह [वैरिएडिक टपल टाइप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) इस्तेमाल करने का इशारा है; हमारे पास ऐरे है और उसके एलिमेंट के साथ काम करना है।

वैरिएडिक टपल टाइप जानने पर हल काफ़ी साफ़ है। सिर में कुछ भी और फिर आख़िरी एलिमेंट लेना है। [कंडीशनल टाइप में टाइप इन्फ़रेंस](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) के साथ मिलाने पर आख़िरी एलिमेंट infer करना आसान है:

```ts
type Last<T extends any[]> = T extends [...infer X, infer L] ? L : never;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
