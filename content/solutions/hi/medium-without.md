---
id: 5117
title: Without
lang: hi
level: medium
tags: union array
origin: ghaiklor
---

## चुनौती

Lodash.without का टाइप संस्करण बनाएँ। Without<T, U> ऐरे T और संख्या या ऐरे U लेता है और U के एलिमेंट के बिना ऐरे लौटाता है।

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## हल

यह चुनौती वाक़ई दिलचस्प थी। हमें ऐसा टाइप बनाना है जो टपल से आइटम छाँट सके। शुरुआती टाइप से शुरू करते हैं:

```typescript
type Without<T, U> = any;
```

हमें टपल के ख़ास आइटम के साथ काम करना है, इसलिए मैं इन्फ़रेंस से एक आइटम और बाकी टपल लेता हूँ:

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

टपल से आइटम मिलने पर जाँच सकते हैं कि वह टाइप `U` है या नहीं। यह जाँच इसलिए चाहिए ताकि तय हो कि एलिमेंट परिणाम में जोड़ना है या नहीं:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

अगर वह इनपुट टाइप `U` को “extend” करता है, तो परिणाम में उसकी ज़रूरत नहीं। इसलिए उसे छोड़कर उसके बिना टपल लौटाते हैं। लेकिन बाकी आइटम पर भी काम करना है, इसलिए खाली टपल नहीं, बल्कि `Without` की फिर से रिकर्सिव कॉल वाला टपल लौटाते हैं:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

इस तरह हम `T` में से वह सब छोड़ देते हैं जो `U` में बताया गया है। लेकिन जब जाँच कहे कि एलिमेंट नहीं छोड़ना है, तो ख़ुद एलिमेंट वाला टपल लौटाते हैं:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

एक आख़िरी `never` टाइप बचा है। चूँकि हम वैरिएडिक टपल टाइप के साथ काम कर रहे हैं और उन्हें स्प्रेड कर रहे हैं, `never` की जगह खाली टपल लौटाना है:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

जब `U` प्रिमिटिव टाइप हो, तब हल काम करता है। लेकिन चुनौती में वह संख्याओं का टपल भी हो सकता है। इसके लिए `H extends U` में टाइप `U` को ऐसा कंडीशनल टाइप बना सकते हैं जो यह मामला जाँचे।

अगर `U` संख्याओं का टपल है, तो उसके सभी आइटम यूनियन के रूप में लौटाते हैं, नहीं तो बस `U`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

बधाई हो! हमने lodash की `.without()` मेथड टाइप सिस्टम में बना ली।

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
