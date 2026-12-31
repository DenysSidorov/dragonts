---
id: 4471
title: Zip
lang: hi
level: medium
tags: tuple
origin: ghaiklor
---

## चुनौती

इस चुनौती में आपको टाइप `Zip<T, U>` बनाना है, T और U को `Tuple` होना चाहिए

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## हल

पहले वह शुरुआती टाइप घोषित करते हैं जिससे चुनौती का हल बनाएँगे। टाइप पैरामीटर `T` में पहला टपल आता है जिसे zip करना है, और `U` में दूसरा:

```typescript
type Zip<T, U> = any;
```

कोड में जाने से पहले एक उदाहरण से बताता हूँ कि यहाँ zip का क्या मतलब है। जैसे, आपके पास टपल `[1, 2]` और टपल `[true, false]` हैं। उनके पहले एलिमेंट को एक नए टपल में मिलाना है: `[1, true]`। फिर दूसरे एलिमेंट के साथ यही: `[2, false]`। अंत में इन टपल को एक और टपल में रखना है: `[[1, true], [2, false]]`। zip का यही मतलब है।

जैसा दिख रहा है, टपल का पहला एलिमेंट ले पाना ज़रूरी है। यह इन्फ़रेंस से हो सकता है! पहला टपल `T` लें और उससे आइटम (`TI`) और पूँछ (`TT`) infer करें:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

लेकिन एक और टपल है जिस पर हमने ध्यान नहीं दिया। दूसरा टपल `U` लेकर उसके साथ भी यही करें: आइटम (`UI`) और पूँछ (`UT`) infer करें:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

अगर दोनों टपल में आइटम और पूँछ हैं, तो उन्हें zip कर सकते हैं। इसके लिए `TI` और `UI` वाला टपल लौटाते हैं:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

समस्या यह है कि बाकी आइटम पर काम नहीं होता। बस एक टपल मिलता है, और कुछ नहीं। इसके लिए `Zip` को फिर बुलाकर उसे दोनों पूँछ दे सकते हैं। यह भी न भूलें कि टपल का टपल चाहिए, इसलिए उसे एक बार और वर्गाकार कोष्ठक में रखते हैं:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

पूँछ ख़त्म होने तक रिकर्सिव रूप से zip करना बढ़िया है। लेकिन `Zip` टाइप से अंत में टपल का टपल मिलता है, जो हमारे टपल के टपल के अंदर चला जाता है, और यह हमें नहीं चाहिए। उसे खोलना है, इसलिए `Zip` बुलाते समय वैरिएडिक टपल टाइप से टपल को खोल सकते हैं:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

आख़िरी सवाल यह है कि जब पूँछ न बचे तो क्या करें? `never` टाइप लौटाने की जगह बस खाली टपल लौटा सकते हैं। तब हमारा स्प्रेड टपल में कुछ नहीं जोड़ेगा।

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
