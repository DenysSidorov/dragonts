---
id: 3196
title: Flip Arguments
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

lodash के `_.flip` का टाइप संस्करण बनाएँ।

टाइप `FlipArguments<T>` को फ़ंक्शन टाइप `T` चाहिए, और यह एक नया फ़ंक्शन टाइप लौटाता है जिसका रिटर्न टाइप T जैसा है लेकिन पैरामीटर उल्टे क्रम में हैं।

उदाहरण के लिए:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## हल

इस चुनौती का हल बहुत सीधा है। जाँचें कि टाइप `T` फ़ंक्शन टाइप है या नहीं, और अगर है, तो उसके आर्ग्युमेंट उल्टे कर दें।

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

फ़ंक्शन के आर्ग्युमेंट `P` में और उसका रिटर्न टाइप `R` में लेने के बाद, आर्ग्युमेंट उल्टे करके ऊपर वाली अभिव्यक्ति से वही लौटाते हैं।

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
