---
id: 2
title: Get Return Type
lang: hi
level: medium
tags: infer built-in
origin: ghaiklor
---

## चुनौती

बिल्ट-इन जेनेरिक `ReturnType<T>` को उसका इस्तेमाल किए बिना बनाएँ।

उदाहरण के लिए

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```

## हल

[कंडीशनल टाइप में टाइप इन्फ़रेंस](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) कब इस्तेमाल करें, इसका मोटा नियम है: जब पक्का न हो कि वहाँ कौन-सा टाइप होगा। इस चुनौती में ठीक यही है। हमें फ़ंक्शन का रिटर्न टाइप नहीं पता, और उसे निकालना है।

हमारे पास ऐसा फ़ंक्शन है जो टाइप सिस्टम में `() => void` जैसा दिखता है। लेकिन हमें नहीं पता कि `void` की जगह क्या होना चाहिए। तो उसे `infer R` से बदलते हैं, और यह हल की ओर पहला क़दम होगा:

```ts
type MyReturnType<T> = T extends () => infer R ? R : T;
```

अगर टाइप `T` को फ़ंक्शन में असाइन किया जा सकता है, तो उसका रिटर्न टाइप infer करके लौटाते हैं, नहीं तो ख़ुद `T`। काफ़ी सीधा है।

इस हल की समस्या यह है कि पैरामीटर वाला फ़ंक्शन देने पर उसे हमारे टाइप `() => infer R` में असाइन नहीं किया जा सकता।

`...args: any[]` जोड़कर बताते हैं कि हम कोई भी पैरामीटर ले सकते हैं और हमें उनसे मतलब नहीं:

```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : T;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
