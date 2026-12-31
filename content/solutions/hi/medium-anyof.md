---
id: 949
title: AnyOf
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

टाइप सिस्टम में Python जैसा `any` फ़ंक्शन बनाएँ। टाइप एक ऐरे लेता है और अगर उसका कोई भी एलिमेंट सत्य हो तो `true` लौटाता है। अगर ऐरे खाली हो, तो `false` लौटाएँ।

उदाहरण के लिए:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

## हल

यह चुनौती देखते ही मेरा पहला विचार [वितरणशील कंडीशनल टाइप](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types) इस्तेमाल करने का था।

`T[number]` से हम टपल के सभी एलिमेंट का यूनियन ले सकते हैं। एलिमेंट के यूनियन पर चलने से `false` या `true` टाइप का यूनियन मिलता है। अगर सभी एलिमेंट से `false` मिला, तो परिणाम `false` लिटरल टाइप है। लेकिन एक भी `true` जैसा एलिमेंट होने पर `true` लिटरल टाइप आ जाता है। तब हमारे यूनियन में `false` और `true` दोनों होंगे, जिनका मेल `boolean` है। यूनियन के परिणाम की `false` लिटरल टाइप से तुलना बता देती है कि कोई `true` एलिमेंट था या नहीं।

लेकिन इसका असली कोड काफ़ी अजीब निकला। मुझे यह पसंद नहीं है, देखिए:

```typescript
type AnyOf<T extends readonly any[], I = T[number]> = (
  I extends any ? (I extends Falsy ? false : true) : never
) extends false
  ? false
  : true;
```

तो मैंने सोचना शुरू किया कि क्या इसे सँभालने में आसान बना सकते हैं? पता चला कि हाँ। टपल टाइप से इन्फ़रेंस और वैरिएडिक टपल टाइप का मेल याद करें। हमने इन्हें [Last](./medium-last.md), [Pop](./medium-pop.md) और ऐसी दूसरी चुनौतियाँ हल करते समय इस्तेमाल किया था।

हम टपल से एक एलिमेंट और बाकी सब को infer करने से शुरू करते हैं:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? never
  : never;
```

कैसे जाँचें कि infer किया गया एलिमेंट `H` असत्य जैसा (falsy) है? पहले ऐसा टाइप बना सकते हैं जो falsy टाइप दिखाए। उसे `Falsy` कहते हैं:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };
```

falsy मानों वाला टाइप होने पर हम कंडीशनल टाइप से जाँच सकते हैं कि `H` उस टाइप को extend करता है या नहीं:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? never
    : never
  : never;
```

अगर एलिमेंट falsy है तो क्या करें? मतलब हम अब भी यह देख रहे हैं कि कम से कम एक truthy एलिमेंट है या नहीं। इसलिए रिकर्सिव रूप से आगे बढ़ते हैं:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : never
  : never;
```

आख़िरकार, जब दिखे कि एलिमेंट falsy नहीं है, तो वह truthy है। अब रिकर्शन जारी रखने का कोई मतलब नहीं, क्योंकि हमें पता है कि truthy एलिमेंट है। इसलिए `true` लिटरल टाइप लौटाकर रिकर्शन से बाहर आ जाते हैं:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : never;
```

आख़िरी स्थिति है जब टपल खाली हो। तब हमारा इन्फ़रेंस काम नहीं करेगा, यानी कोई truthy एलिमेंट निश्चित रूप से नहीं है। ऐसे में `false` लौटा सकते हैं:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

इस तरह हमने टाइप सिस्टम में `AnyOf` फ़ंक्शन बनाया। संदर्भ के लिए पूरा कोड यह है:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };

type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

## संदर्भ

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
