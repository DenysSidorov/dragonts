---
id: 191
title: Append Argument
lang: hi
level: medium
tags: arguments
origin: ghaiklor
---

## चुनौती

दिए गए फ़ंक्शन टाइप `Fn` और किसी भी टाइप `A` के लिए (यहाँ “किसी भी” का मतलब है कि हम टाइप को सीमित नहीं कर रहे, any टाइप की बात नहीं है 😉) एक जेनेरिक टाइप बनाएँ, जो पहला आर्ग्युमेंट `Fn` और दूसरा `A` ले, और ऐसा फ़ंक्शन टाइप `G` दे जो `Fn` जैसा ही हो, बस अंत में आर्ग्युमेंट `A` जुड़ा हो।

उदाहरण के लिए,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> यह प्रश्न [@maciejsikora](https://github.com/maciejsikora) के [मूल लेख](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) से लिया गया है

## हल

दिलचस्प चुनौती है! इसमें टाइप इन्फ़रेंस, वैरिएडिक टपल टाइप, कंडीशनल टाइप, बहुत-सी रोचक चीज़ें हैं।

हम फ़ंक्शन के पैरामीटर और उसका रिटर्न टाइप infer करने से शुरू करते हैं। कंडीशनल टाइप इसमें मदद करेंगे। टाइप infer होने के बाद हम अपना फ़ंक्शन सिग्नेचर लौटा सकते हैं, जो फ़िलहाल इनपुट की कॉपी है:

```ts
type AppendArgument<Fn, A> = Fn extends (args: infer P) => infer R
  ? (args: P) => R
  : never;
```

ज़ाहिर है, यह हल अभी तैयार नहीं है। क्यों? क्योंकि हम जाँच रहे हैं कि `Fn` को एक ही पैरामीटर `args` वाले फ़ंक्शन में असाइन किया जा सकता है। यह सही नहीं है, पैरामीटर एक से अधिक हो सकते हैं या बिल्कुल नहीं।

इसे ठीक करने के लिए स्प्रेड पैरामीटर इस्तेमाल कर सकते हैं:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (args: P) => R
  : never;
```

अब कंडीशनल टाइप की शर्त सत्य होती है, इसलिए हम “true” शाखा में जाते हैं, जहाँ टाइप पैरामीटर `P` (फ़ंक्शन के पैरामीटर) और टाइप पैरामीटर `R` (रिटर्न टाइप) हैं। जो हमें चाहिए वह टाइप पैरामीटर `P` में है। अब बस infer किए गए टाइप से अपना नया फ़ंक्शन सिग्नेचर बनाना है:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P]) => R
  : never;
```

हमारे पास ऐसा टाइप है जो इनपुट फ़ंक्शन लेकर infer किए गए टाइप वाला नया फ़ंक्शन लौटाता है। अब पैरामीटर सूची में माँगा गया पैरामीटर `A` जोड़ सकते हैं:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P, A]) => R
  : never;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Rest parameters in function type](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)
