---
id: 2257
title: MinusOne
lang: hi
level: medium
tags: math
origin: ghaiklor
---

## चुनौती

एक संख्या (हमेशा धनात्मक) टाइप के रूप में दी गई है। आपके टाइप को उससे एक कम संख्या लौटानी चाहिए।

उदाहरण के लिए:

```ts
type Zero = MinusOne<1> // 0
type FiftyFour = MinusOne<55> // 54
```

## हल

यह वाक़ई कठिन काम है। TypeScript संख्या लिटरल टाइप के साथ काम करने के लिए कुछ भी नहीं देता, बिल्कुल कुछ नहीं।

इसलिए कोई जुगाड़ करना होगा, और मुझे नहीं लगता कि इसमें मज़ा आएगा। समझ लीजिए कि यह हल काफ़ी जुगाड़ वाला होगा, और (लिखते समय) मुझे नहीं पता कि इससे बेहतर तरीका है या नहीं।

मैंने ख़ुद से पूछा, “हमने संख्या लिटरल टाइप के साथ कहाँ काम किया, बिना उन्हें लिटरल टाइप के रूप में लिखे?” मुझे एक ही जवाब सूझा: टपल!

कुछ चुनौतियों में हमने टपल के साथ काम किया और इंडेक्स्ड एक्सेस टाइप से उनकी लंबाई ली। सिंटैक्स याद है? बस इतना-सा: टपल पर सीधे `length` प्रॉपर्टी लेना।

तो मैंने सोचा, हम ज़रूरी लंबाई (यानी इनपुट संख्या) का टपल बनाएँ और उससे आख़िरी एलिमेंट के बिना वाला हिस्सा infer करें। फिर infer किए गए टपल की लंबाई लें, जो एक एलिमेंट छोटा है।

ज़रूरी लंबाई का टपल बनाने वाले सहायक टाइप से शुरू करते हैं। उसे `Tuple` कहते हैं:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = never;
```

यह टपल की लंबाई और एक अस्थायी संचायक लेता है, जिसमें ख़ुद टपल रहता है। अब जाँचना है कि अस्थायी संचायक की लंबाई ज़रूरत जितनी है या नहीं। इसके लिए उसकी `length` प्रॉपर्टी लेकर ज़रूरी लंबाई से तुलना करते हैं:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? never
  : never;
```

ज़रूरी लंबाई का टपल मिलते ही उसे लौटाते हैं:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : never;
```

लेकिन जब तक ज़रूरी टपल नहीं है, उसे किसी तरह बनाना होगा। इसके लिए रिकर्सिव टाइप लगाकर अस्थायी संचायक में एक एलिमेंट जोड़ते हैं। ऐसा तब तक करते हैं जब तक उसमें ज़रूरी संख्या में एलिमेंट न हो जाएँ:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
```

अब जैसे `5` पैरामीटर देकर टाइप को बुलाएँ, तो 5 `unknown` एलिमेंट वाला टपल मिलेगा। उस टपल की `length` प्रॉपर्टी लेने पर संख्या लिटरल टाइप `5` मिलता है। ठीक वही जो चाहिए था।

ऐसे टपल से संख्या लिटरल टाइप `4` कैसे पाएँ? आख़िरी एलिमेंट के बिना वाला हिस्सा infer करके!

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? never
  : never;
```

इस बनावट से टाइप पैरामीटर `L` में आख़िरी `unknown` एलिमेंट के बिना वाला टपल मिलेगा। यानी एक एलिमेंट छोटा टपल।

अब बस `length` प्रॉपर्टी का टाइप लौटाना है:

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

इस तरह हमने टाइप सिस्टम में एक सरल घटाव बना लिया। जैसे `MinusOne<5>` बुलाने पर परिणाम टाइप लिटरल `4` होगा।

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

लेकिन ध्यान दें कि TypeScript के हाल के संस्करणों में रिकर्सिव कॉल की जाँच जोड़ी गई है। इसलिए सच कहूँ तो 50 से बड़ी संख्याओं वाले टेस्ट हम पास नहीं करते। यानी मैं इसे सचमुच हल नहीं कह सकता।

अगर आपके पास बेहतर विचार हो, तो व्याख्या के साथ टिप्पणी में ज़रूर लिखें। धन्यवाद!

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
