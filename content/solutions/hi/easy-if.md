---
id: 268
title: If
lang: hi
level: easy
tags: utils
origin: ghaiklor
---

## चुनौती

यूटिलिटी टाइप `If<C, T, F>` बनाएँ, जो शर्त `C`, सत्य होने पर मान `T` और असत्य होने पर मान `F` लेता है। `C` से अपेक्षा है कि वह `true` या `false` हो, जबकि `T` और `F` किसी भी टाइप के हो सकते हैं।

उदाहरण के लिए:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

## हल

अगर आप तय नहीं कर पा रहे कि TypeScript में [कंडीशनल टाइप](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) कब इस्तेमाल करें, तो जवाब है: जब टाइप पर “if” लगाना हो। यहाँ हमें ठीक यही करना है।

अगर शर्त वाला टाइप `true` निकले, तो “true” शाखा लेनी है, नहीं तो “false” शाखा:

```ts
type If<C, T, F> = C extends true ? T : F;
```

इस तरह कंपाइल त्रुटि मिलेगी, क्योंकि हम `C` को बूलियन टाइप में असाइन करने की कोशिश कर रहे हैं, पर ऐसी कोई सीमा नहीं लगाई है। टाइप पैरामीटर `C` में `extends boolean` जोड़कर इसे ठीक करते हैं:

```ts
type If<C extends boolean, T, F> = C extends true ? T : F;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
