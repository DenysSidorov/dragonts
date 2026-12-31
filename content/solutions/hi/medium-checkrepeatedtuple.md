---
id: 27958
title: CheckRepeatedTuple
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

टाइप `CheckRepeatedChars<T>` बनाएँ, जो बताए कि टाइप `T` में दोहराए गए सदस्य हैं या नहीं

उदाहरण के लिए:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## हल

इस चुनौती का विचार यह जाँचना है कि टपल में दोहराए गए एलिमेंट हैं या नहीं। हमें उसका एक-एक एलिमेंट लेकर देखना है कि वह दोहराया गया है या नहीं।

इसके लिए पहला एलिमेंट infer करके जाँच सकते हैं कि वह टपल के बाकी हिस्से में है या नहीं। यानी हम पहला एलिमेंट `F` infer करेंगे और देखेंगे कि वह यूनियन `Rest[number]` को extend करता है या नहीं।

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

अगर पहला एलिमेंट `F`, `Rest[number]` में है, तो वह दोहराया गया है, इसलिए `true` लौटाते हैं। अगर नहीं है, तो टपल के बाकी हिस्से `Rest` के साथ `CheckRepeatedTuple` को रिकर्सिव रूप से फिर बुलाते हैं, ताकि दिए गए टपल का पहला एलिमेंट infer करने की प्रक्रिया दोहराई जाए।

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
