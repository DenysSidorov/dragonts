---
id: 5140
title: Trunc
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`Math.trunc` का टाइप संस्करण बनाएँ, जो स्ट्रिंग या संख्या ले और दशमलव के बाद के अंक हटाकर संख्या का पूर्णांक भाग लौटाए।

उदाहरण के लिए:

```typescript
type A = Trunc<12.34> // 12
```

## हल

अगर संख्या ख़ुद स्ट्रिंग हो, तो बिंदु से पहले का हिस्सा पाना आसान है। तब बस स्ट्रिंग को बिंदु पर बाँटकर पहला हिस्सा लेना है।

TypeScript के टेम्पलेट लिटरल टाइप की बदौलत यह आसान है। पहले उस शुरुआती टाइप से शुरू करेंगे जिसे बनाना है:

```typescript
type Trunc<T> = any;
```

हमारे पास एक टाइप पैरामीटर है, जो ख़ुद संख्या लेगा। जैसा कहा, स्ट्रिंग बाँटने पर पहला हिस्सा आसानी से मिल जाएगा, इसलिए संख्या को स्ट्रिंग में बदलना है:

```typescript
type Trunc<T> = `${T}`;
```

त्रुटि मिलती है: “Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined”। इसे ठीक करने के लिए टाइप पैरामीटर `T` पर जेनेरिक सीमा लगाएँगे, ताकि इनपुट केवल संख्या और स्ट्रिंग हों:

```typescript
type Trunc<T extends number | string> = `${T}`;
```

अब संख्या स्ट्रिंग के रूप में है। आगे कंडीशनल टाइप से जाँच सकते हैं कि स्ट्रिंग में बिंदु है या नहीं। अगर है, तो उसके हिस्से infer करेंगे:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

इस जाँच से हम बिंदु होने और न होने वाले मामलों में फ़र्क कर सकते हैं।

बिंदु होने पर उससे पहले का टुकड़ा टाइप पैरामीटर `R` में मिलेगा, और बिंदु के बाद का हिस्सा छोड़कर उसे लौटा सकते हैं:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

लेकिन स्ट्रिंग में बिंदु न हो तो क्या लौटाएँ? मतलब काटने को कुछ नहीं है, इसलिए इनपुट टाइप बिना बदले लौटाते हैं:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

इस तरह हल लिखते समय के सभी टेस्ट पास हो जाते हैं!

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
