---
id: 3057
title: Push
lang: hi
level: easy
tags: array
origin: ghaiklor
---

## चुनौती

`Array.push` का जेनेरिक संस्करण बनाएँ

उदाहरण के लिए:

```typescript
type Result = Push<[1, 2], '3'> // [1, 2, '3']
```

## हल

यह वाक़ई आसान है। ऐरे में एलिमेंट जोड़ने वाला टाइप बनाने के लिए दो काम करने हैं। पहला, ऐरे के सभी एलिमेंट लेना, और दूसरा, उनमें एक और एलिमेंट जोड़ना।

ऐरे के सभी एलिमेंट पाने के लिए हम वैरिएडिक टपल टाइप इस्तेमाल कर सकते हैं। तो इनपुट टाइप `T` के उन्हीं एलिमेंट वाला ऐरे लौटाते हैं:

```typescript
type Push<T, U> = [...T];
```

कंपाइल त्रुटि मिलती है: “A rest element type must be an array type”। मतलब, जो टाइप ऐरे जैसे नहीं हैं उन पर वैरिएडिक टपल टाइप नहीं लगा सकते। इसलिए जेनेरिक सीमा जोड़कर बताते हैं कि हम केवल ऐरे के साथ काम कर रहे हैं:

```typescript
type Push<T extends unknown[], U> = [...T];
```

अब टाइप पैरामीटर `T` में आए ऐरे की एक कॉपी हमारे पास है। बस `U` का एलिमेंट जोड़ना बाकी है:

```typescript
type Push<T extends unknown[], U> = [...T, U];
```

इस तरह हमने टाइप सिस्टम में push क्रिया बना ली।

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
