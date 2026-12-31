---
id: 5317
title: LastIndexOf
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

`Array.lastIndexOf` का टाइप संस्करण बनाएँ। `LastIndexOf<T, U>` ऐरे `T` और कोई भी `U` लेता है और ऐरे `T` में आख़िरी `U` का इंडेक्स लौटाता है

उदाहरण के लिए:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## हल

टपल में आख़िरी इंडेक्स खोजने के लिए दाईं ओर से तब तक चल सकते हैं जब तक आइटम न मिले। मिलने पर बस उसकी जगह लेनी है। सुनने में सरल है, तो शुरू करते हैं।

हमेशा की तरह, शुरू करने के लिए खाली टाइप:

```typescript
type LastIndexOf<T, U> = any;
```

इस टाइप में दो टाइप पैरामीटर `T` और `U` हैं, जहाँ `T` टपल है और `U` वह आइटम जिसे हम खोज रहे हैं। कंडीशनल टाइप से शुरू करते हैं, जिसमें टपल के दो हिस्से infer करते हैं: एक आख़िरी आइटम (`I`) और दूसरा बाकी (`R`):

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

दाईं ओर से आइटम मिलने पर जाँच सकते हैं कि वह खोजे जा रहे आइटम के बराबर है या नहीं। इसके लिए बिल्ट-इन टाइप `Equal` है:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

मेल हो जाए तो क्या? मतलब आइटम मिल गया, लेकिन इंडेक्स क्या है? मेल का इंडेक्स बाईं ओर बचे हिस्से की लंबाई के बराबर है, है न? इसलिए उसी लंबाई को इंडेक्स बना सकते हैं:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

मेल न होने पर रिकर्सिव रूप से इंडेक्स खोजते रहना है:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

अंत में, अगर मेल मिला ही नहीं, तो जवाब में `-1` लौटाते हैं:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
