---
id: 1978
title: Percentage Parser
lang: hi
level: medium
tags: parser
origin: ghaiklor
---

## चुनौती

PercentageParser<T extends string> बनाएँ। T को रेगुलर एक्सप्रेशन `/^(\+|\-)?(\d*)?(\%)?$/` से मिलाएँ और तीन मिलान पाएँ।

संरचना यह होनी चाहिए: [`प्लस या माइनस`, `संख्या`, `इकाई`]। जो न मिले, उसका डिफ़ॉल्ट खाली स्ट्रिंग है।

उदाहरण के लिए:

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```

## हल

कुछ पार्स करना सचमुच दिलचस्प काम है (कम से कम मेरे लिए)। हालाँकि यहाँ ज़्यादा कुछ नहीं कर सकते, क्योंकि हमारे पास केवल टाइप सिस्टम है। पीढ़ियों तक याद रखा जाने वाला हल तो नहीं बनेगा, लेकिन ठीक-ठाक ज़रूर होगा।

स्ट्रिंग से तीन चीज़ें पार्स करनी हैं: चिह्न, संख्या और प्रतिशत चिह्न। हल सरल रखने के लिए काम को तीन अलग टाइप में बाँटते हैं। पहला टाइप स्ट्रिंग से चिह्न निकालेगा, दूसरा संख्या लौटाएगा और तीसरा प्रतिशत चिह्न।

पहले चिह्न से शुरू करते हैं। जाँचना है कि स्ट्रिंग का पहला अक्षर प्लस या माइनस है या नहीं। इसके लिए पहला अक्षर infer करना है:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}` ? never : never;
```

टाइप पैरामीटर `S` में पहला अक्षर होने पर जाँच सकते हैं कि वह प्लस या माइनस है या नहीं। अगर है, तो `S`, यानी अभी infer किया गया चिह्न, लौटाते हैं। बाकी सभी मामलों में खाली स्ट्रिंग, यानी न प्लस है, न माइनस:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}`
  ? S extends "+" | "-"
    ? S
    : ""
  : "";
```

इस तरह हमें ऐसा टाइप मिला जो स्ट्रिंग में चिह्न होने पर उसे लौटाता है। अब प्रतिशत चिह्न के लिए भी यही कर सकते हैं।

जाँचते हैं कि आई हुई स्ट्रिंग के अंत में प्रतिशत चिह्न है या नहीं:

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? never : never;
```

अगर प्रतिशत चिह्न है, तो... प्रतिशत चिह्न लौटाते हैं, नहीं तो खाली स्ट्रिंग। बस इतना ही।

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? "%" : "";
```

चिह्न निकालने वाले दो पार्सर होने पर ख़ुद संख्या के बारे में सोच सकते हैं। स्ट्रिंग का वह हिस्सा infer करना है जो चिह्नों के बीच है। समस्या यह है कि ये चिह्न वैकल्पिक हैं।

वैकल्पिक अक्षर के लिए वही जाँच दोहरानी है जो हम पहले कर चुके हैं। क्यों? क्योंकि अगर चिह्न न हटाएँ, तो वे संख्या में आ जाएँगे। हमें यह नहीं चाहिए। चिह्न हों तो उन्हें हटाना है, न हों तो नहीं।

लेकिन हम ख़ुशक़िस्मत हैं, यह काम पिछले पार्सर में हो चुका है। बस उन्हें मिलाकर संख्या infer करनी है:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? never : never;
```

देख रहे हैं क्या हो रहा है? पहले हम चिह्न पार्स करते हैं, और अगर वह है, तो एक चिह्न अक्षर मिलता है जो टेम्पलेट लिटरल टाइप का हिस्सा बन जाता है। इसलिए infer होने वाला हिस्सा चिह्न के बिना रह जाता है। प्रतिशत चिह्न के साथ भी यही है। वह हो, तो टेम्पलेट लिटरल टाइप का हिस्सा बनेगा, infer होने वाले हिस्से का नहीं।

अब केवल संख्या बची, जिसे हम `infer` से infer कर रहे हैं। उसे लौटाते हैं:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? N : "";
```

शर्त लगाता हूँ, आप समझ गए होंगे कि इन्हें कैसे मिलाना है। चुनौती के विवरण के अनुसार तीन एलिमेंट वाला टपल लौटाना है। तो वही करते हैं और उसे अपने टाइप से भरते हैं:

```typescript
type PercentageParser<A extends string> = [
  ParseSign<A>,
  ParseNumber<A>,
  ParsePercent<A>,
];
```

बधाई हो! हमने टाइप सिस्टम में एक सरल पार्सर बना लिया।

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
