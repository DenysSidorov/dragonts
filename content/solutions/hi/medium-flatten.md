---
id: 459
title: Flatten
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

इस चुनौती में आपको ऐसा टाइप लिखना है जो ऐरे ले और समतल (flatten) किए गए ऐरे का टाइप दे।

उदाहरण के लिए:

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, 5]
```

## हल

यहाँ आधार स्थिति खाली ऐरे है। खाली ऐरे मिले तो खाली ऐरे ही लौटाते हैं, वह वैसे भी समतल है। नहीं तो ख़ुद `T`:

```typescript
type Flatten<T> = T extends [] ? [] : T;
```

लेकिन अगर `T` खाली ऐरे नहीं है, तो या तो हमारे पास एलिमेंट वाला ऐरे है या ख़ुद एलिमेंट। एलिमेंट वाला ऐरे हो तो क्या करना है? उससे एक आइटम और पूँछ infer करनी है। फ़िलहाल infer किए गए आइटम ही लौटा देते हैं:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [H, T]
  : [T];
```

वैसे, उस मामले पर ध्यान दें जब यह एलिमेंट वाला ऐरे नहीं है। मतलब यह ऐरे है ही नहीं, इसलिए हम इसे ख़ुद एलिमेंट मानते हैं और टपल में लपेटकर लौटा देते हैं।

ऐरे का सिर और पूँछ जानने के बाद हम `Flatten` को बार-बार रिकर्सिव रूप से बुलाकर उसे ये infer किए गए आइटम दे सकते हैं। इस तरह हम आइटम को तब तक समतल करते हैं जब तक वह ऐरे न रहे, और फिर ख़ुद आइटम `[T]` लौटाते हैं:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [...Flatten<H>, ...Flatten<T>]
  : [T];
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
