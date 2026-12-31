---
id: 3192
title: Reverse
lang: hi
level: medium
tags: tuple
origin: ghaiklor
---

## चुनौती

`Array.reverse` का टाइप संस्करण बनाएँ

उदाहरण के लिए:

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## हल

टपल को उल्टा करना जितना लगता है उससे आसान है। टपल का आख़िरी एलिमेंट लेकर उसे दूसरे टपल में सबसे पहले रखना है। यह क्रिया रिकर्सिव रूप से दोहराने पर अंत में उल्टा टपल मिलता है।

शुरुआती टाइप से शुरू करते हैं, जिसे बाद में भरेंगे:

```typescript
type Reverse<T> = any;
```

जैसा पहले कहा, टपल का आख़िरी एलिमेंट और बाकी हिस्सा लेना है। इसके लिए कंडीशनल टाइप में इन्फ़रेंस लगाते हैं:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

टपल के पहले हिस्से में लगे स्प्रेड पर ध्यान दें। इससे हम कह रहे हैं, “TypeScript, हमें आख़िरी एलिमेंट के बिना पूरा टपल दो, और आख़िरी एलिमेंट को टाइप पैरामीटर `T` में रखो।” आख़िरी एलिमेंट मिलने पर नया टपल बनाकर उसमें `T` रख सकते हैं:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

इससे आख़िरी एलिमेंट पहले आ जाता है। लेकिन यही क्रिया टपल के बाकी एलिमेंट पर भी लगानी है। `Reverse` को फिर रिकर्सिव रूप से बुलाने से यह आसानी से हो जाता है:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

लेकिन `Reverse` बुलाने से टपल के अंदर टपल मिलता है, और जितना बुलाएँ, उतनी गहराई बढ़ती है। हमें यह नहीं चाहिए, हमें सपाट टपल चाहिए। `Reverse` टाइप के परिणाम पर स्प्रेड ऑपरेटर लगाकर उसे सपाट कर सकते हैं:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

अगर टाइप पैरामीटर `T` सिर और पूँछ के पैटर्न से मेल न खाए तो? तब खाली टपल लौटाते हैं, ताकि स्प्रेड न टूटे:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
