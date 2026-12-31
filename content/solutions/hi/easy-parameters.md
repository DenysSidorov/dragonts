---
id: 3312
title: Parameters
lang: hi
level: easy
tags: infer tuple built-in
origin: ghaiklor
---

## चुनौती

बिल्ट-इन जेनेरिक Parameters<T> को उसका इस्तेमाल किए बिना बनाएँ।

उदाहरण के लिए:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```

## हल

इस चुनौती में हमें फ़ंक्शन की जानकारी का एक हिस्सा निकालना है, ठीक-ठीक कहें तो फ़ंक्शन के पैरामीटर। ऐसे टाइप से शुरू करते हैं जो जेनेरिक टाइप `T` लेता है, जिससे हम पैरामीटर निकालेंगे:

```typescript
type MyParameters<T> = any;
```

अब “जिस टाइप का हमें अभी पता नहीं, उसे पाने” का सही तरीका क्या है? इन्फ़रेंस! लेकिन उससे पहले फ़ंक्शन से मिलान करने वाले एक सरल कंडीशनल टाइप से शुरू करते हैं:

```typescript
type MyParameters<T> = T extends (...args: any[]) => any ? never : never;
```

यहाँ हम जाँचते हैं कि टाइप `T` किसी भी आर्ग्युमेंट और किसी भी रिटर्न टाइप वाले फ़ंक्शन से मेल खाता है या नहीं। अब पैरामीटर सूची में `any[]` की जगह इन्फ़रेंस लगा सकते हैं:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? never : never;
```

इस तरह TypeScript कंपाइलर फ़ंक्शन की पैरामीटर सूची infer करके उसे टाइप `P` में रख देगा। अब बस शाखा से वही टाइप लौटाना है:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? P : never;
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
