---
id: 4260
title: AllCombinations
lang: hi
level: medium
tags: union
origin: ghaiklor
---

## चुनौती

टाइप `AllCombinations<S>` बनाएँ, जो स्ट्रिंग के वे सभी संयोजन लौटाए जिनमें `S` का हर अक्षर अधिकतम एक बार आए।

उदाहरण के लिए:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## हल

इसे हल करने में मुझे थोड़ा समय और लोगों के कुछ इशारे लगे। कुछ जगह यह काफ़ी कठिन निकला। मैं इसे जितना हो सके क़दम-दर-क़दम समझाने की कोशिश करूँगा, लेकिन यह वादा नहीं कर सकता कि सब कुछ अच्छे से समझा पाऊँगा, माफ़ कीजिए। टिप्पणियों में चर्चा करें और अपनी व्याख्याएँ और हल सुझाएँ, धन्यवाद!

हमें अक्षरों के संयोजन बनाने हैं। सबसे पहले अक्षरों का यूनियन लेने का विचार आता है, ताकि मैप्ड टाइप में उन पर चल सकें। स्ट्रिंग से अक्षरों का यूनियन पाने के लिए यहाँ मौजूद दूसरा हल देख सकते हैं: [StringToUnion](./medium-string-to-union.md)। मैं यहाँ विस्तार में नहीं जाऊँगा। कुछ समझ न आए, तो [StringToUnion](./medium-string-to-union.md) का हल देखें।

तो स्ट्रिंग से अक्षरों का यूनियन पाने वाला टाइप यह है:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

संक्षेप में, हम स्ट्रिंग को पहले अक्षर और बाकी में बाँटते हैं। पहला अक्षर यूनियन का आइटम बनता है, और बाकी रिकर्सिव रूप से उसी टाइप में जाता है। इससे अक्षरों का यूनियन मिलता है, ठीक वही जो चाहिए।

अक्षरों का यूनियन हो, तो उन पर चलना आसान होगा। जिस टाइप को बनाना है, उसके खाली रूप से शुरू करते हैं:

```typescript
type AllCombinations<S> = any;
```

यहाँ टाइप पैरामीटर `S` में वह स्ट्रिंग है जिसके साथ काम करना है। अक्षरों के यूनियन के लिए एक और टाइप पैरामीटर जोड़ते हैं और उसे `U` कहते हैं:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

अब जब हमारे टाइप को `S` में स्ट्रिंग देकर बुलाया जाएगा, तो टाइप पैरामीटर `U` में `S` के अक्षरों का यूनियन होगा। इसे काम करते देखते हैं:

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

संयोजन बनाने के लिए यूनियन से एक अक्षर लेकर उसके आगे दूसरे संयोजन जोड़ने हैं। यह तब तक चलेगा जब तक अक्षर ख़त्म न हो जाएँ। इसलिए ऐसे कंडीशनल टाइप से शुरू करेंगे जो जाँचे कि यूनियन खाली है या नहीं। याद रखें, अक्षर न होने पर `StringToUnion` टाइप `never` लौटाता है। यानी यहाँ असल में `never` टाइप की जाँच है:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

यूनियन खाली होने का मतलब है कि कोई अक्षर नहीं बचा, और हम खाली स्ट्रिंग लौटा सकते हैं:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

नहीं तो यूनियन से एक अक्षर और बाकी अक्षर लेने हैं। यह वितरणशील मैप्ड टाइप से आसानी से हो सकता है। लेकिन एक साथ बहुत कुछ न हो, इसलिए अभी ऐसा मैप्ड टाइप जोड़ते हैं जो बस अक्षर लौटाए:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

इस टाइप से हमें ऐसा ऑब्जेक्ट टाइप मिलता है जिसकी कुंजियाँ और मान स्ट्रिंग के अक्षर हैं। जैसे:

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

कंपाइलर शिकायत करता है: “Type 'U' is not assignable to type 'string | number | symbol'”। टाइप पैरामीटर `U` पर जेनेरिक सीमा जोड़कर इसे ठीक कर सकते हैं:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

अब हर अक्षर के लिए एक प्रॉपर्टी है, तो अकेले अक्षर की जगह संयोजन रखना शुरू कर सकते हैं। यानी मान में `C` की जगह ऐसी स्ट्रिंग चाहिए जो `C` से शुरू हो और उसके बाद दूसरे संयोजन हों:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

लेकिन `AllCombinations` टाइप को रिकर्सिव रूप से बुलाते समय मैंने पैरामीटर में दो `never` टाइप रख दिए। सोचते हैं कि वहाँ क्या होना चाहिए।

पहला टाइप पैरामीटर `S` इनपुट स्ट्रिंग है। इस चरण पर हमें उसकी परवाह नहीं, क्योंकि उसके अक्षरों का यूनियन हमारे पास है। दूसरा टाइप पैरामीटर वे अक्षर हैं जिनके साथ काम करना है। उनमें से एक (`C`) पहले ही अपनी जगह पर है, इसलिए उसके बिना बाकी देने हैं। इसलिए यूनियन से `C` हटाते हैं:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

चूँकि `U` यूनियन है, `never` टाइप से जाँचते समय पक्का करना है कि कंडीशनल टाइप उसे बाँटे नहीं। इसके लिए दोनों को वर्गाकार कोष्ठक में रखते हैं। नहीं तो `never` की जाँच नहीं होगी। इसके बारे में एक दूसरे हल में और पढ़ सकते हैं: [IsNever](./medium-isnever.md)।

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

इस समय अक्षरों के संयोजन ऑब्जेक्ट के रूप में हैं। उन्हें वापस यूनियन में बदलने के लिए ऑब्जेक्ट टाइप पर इंडेक्स्ड एक्सेस टाइप लगाकर `U` की कुंजियों का सब कुछ ले सकते हैं:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

इस तरह हमें कुंजी-मान वाला ऑब्जेक्ट नहीं, बल्कि ऑब्जेक्ट के सभी मानों का यूनियन मिला, यानी हमारे संयोजन।

पहेली का आख़िरी टुकड़ा है हमारे यूनियन में खाली स्ट्रिंग जोड़ना:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

दोनों टाइप वाला पूरा हल यह है:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
