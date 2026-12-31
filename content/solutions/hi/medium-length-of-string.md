---
id: 298
title: Length of String
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

स्ट्रिंग लिटरल की लंबाई निकालें, जो `String#length` जैसा व्यवहार करे।

## हल

पहले मैंने एक मामूली हल आज़माया: इंडेक्स टाइप से `length` प्रॉपर्टी लेना। सोचा, शायद TypeScript इतना होशियार हो कि मान दे दे:

```typescript
type LengthOfString<S extends string> = S["length"];
```

अफ़सोस, नहीं। गणना से मिला टाइप `number` होगा, संख्या लिटरल टाइप नहीं। इसलिए कुछ और सोचना होगा।

क्यों न स्ट्रिंग का पहला अक्षर और पूँछ रिकर्सिव रूप से तब तक infer करें जब तक कोई पहला अक्षर न बचे? इस तरह रिकर्शन ही हमारा गिनने वाला बन जाएगा। ऐसा टाइप लिखने से शुरू करते हैं जो स्ट्रिंग का पहला अक्षर और पूँछ infer करे:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? never
  : never;
```

टाइप पैरामीटर `C` को स्ट्रिंग का पहला अक्षर मिलता है और `T` को पूँछ। पूँछ के साथ टाइप को रिकर्सिव रूप से बुलाते-बुलाते हम कभी न कभी वहाँ रुकेंगे जहाँ कोई अक्षर नहीं है:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? LengthOfString<T>
  : never;
```

समस्या यह है कि गिनती कहाँ रखें। हम एक और टाइप पैरामीटर जोड़ सकते हैं जो गिनती जमा करे, लेकिन TypeScript टाइप सिस्टम में संख्याओं पर काम करने के साधन नहीं देता। काश, एक और टाइप पैरामीटर जोड़कर बस उसका मान बढ़ा सकते।

इसकी जगह टाइप पैरामीटर को अक्षरों का टपल बना सकते हैं और हर रिकर्सिव कॉल पर उसमें पहला अक्षर डाल सकते हैं:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}` ? LengthOfString<T, [C, ...A]> : never;
```

हम स्ट्रिंग लिटरल टाइप को उसके अक्षरों वाले टपल में “बदलते” हैं, जो हमारे नए टाइप पैरामीटर में रखा है। जब कोई अक्षर न बचे (रिकर्शन की आधार स्थिति), तो बस टपल की लंबाई लौटाते हैं:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

एक और टाइप पैरामीटर लाने से टेस्ट टूट गए, क्योंकि अब टाइप को एक की जगह दो पैरामीटर चाहिए। अपने टाइप पैरामीटर को डिफ़ॉल्ट रूप से खाली टपल बनाकर इसे ठीक करते हैं:

```typescript
type LengthOfString<
  S extends string,
  A extends string[] = [],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
