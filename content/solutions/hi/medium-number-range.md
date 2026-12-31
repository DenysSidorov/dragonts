---
id: 8640
title: Number Range
lang: hi
level: medium
tags: union number
origin: ghaiklor
---

## चुनौती

कभी-कभी हम संख्याओं की रेंज सीमित करना चाहते हैं... जैसे।

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## हल

मुझे अंकगणित वाली चुनौतियाँ पसंद भी हैं और नापसंद भी। वे कठिन हैं और जुगाड़ पर टिकी हैं। कठिन होने के लिए पसंद करता हूँ और जुगाड़ पर टिकी होने के लिए नापसंद।

ख़ैर, संख्याओं से शुरू करते हैं। हमें कुछ ख़ास संख्याओं का यूनियन चाहिए। इसके लिए लुकअप टाइप इस्तेमाल कर सकते हैं। जैसे, 0-5 रेंज वाला टपल हो और `number` टाइप से लुकअप करें, तो यूनियन मिल जाएगा:

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

यानी ज़रूरी संख्याओं वाला टपल हो, तो चुनौती हल हो सकती है। उसे कैसे बनाएँ?

पहले निश्चित लंबाई का टपल बनाते हैं। उसे बनाने वाले टाइप को `Tuple` कहते हैं। इसमें एक ही टाइप पैरामीटर `L` होगा, जिससे टपल की लंबाई बताई जाएगी:

```typescript
type Tuple<L extends number> = any;
```

जैसे, हमें लंबाई 2 का टपल बनाना है। तो टाइप पैरामीटर `L` 2 होगा। उसकी तुलना किससे करनी है?

टपल होने पर लुकअप टाइप से `length` प्रॉपर्टी ले सकते हैं। वह टपल की लंबाई संख्या के रूप में लौटाएगी। अगर टपल की लंबाई टाइप पैरामीटर `L` के बराबर है, तो टपल तैयार है:

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

परिभाषा में टाइप पैरामीटर `A` (संचायक) जोड़ते हैं और उसे डिफ़ॉल्ट रूप से खाली रखते हैं, ताकि `A` परिभाषित न होने की कंपाइल त्रुटि ठीक हो:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

अब संचायक की लंबाई 0 है और चाहिए 2, इसलिए शर्त पूरी नहीं होती। ऐसे में हम ख़ुद को रिकर्सिव रूप से बुलाते हैं और संचायक में एक एलिमेंट डालते हैं, जब तक उसकी लंबाई ज़रूरत जितनी न हो जाए:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

संचायक की लंबाई पूरी होते ही कंडीशनल टाइप की शर्त पूरी हो जाएगी और हम उसे लौटा सकते हैं:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

इस टाइप का इस्तेमाल काफ़ी सरल है। जैसे, टपल की लंबाई 5 देने पर 5 never मिलते हैं:

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

हमारे पास ऐसा टाइप है जो ज़रूरी लंबाई का, `never` टाइप से भरा टपल बनाता है। अब चुनौती पर लौटते हैं।

निचला (L) और ऊपरी (H) पैरामीटर हैं, जो रेंज का न्यूनतम और अधिकतम बताते हैं:

```typescript
type NumberRange<L, H> = any;
```

`never` से भरा `L` लंबाई का टपल बनाने पर 0-L रेंज मिलेगी, जिसे डिफ़ॉल्ट रूप से दूसरे संचायक `A` में रखते हैं:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

अब हम `L` स्थान पर हैं और टपल को उन असली संख्याओं से भरना शुरू करना है, जिन्हें बाद में यूनियन में लेंगे। टपल के मान उनके इंडेक्स के बराबर हैं, इसलिए सीधे `length` प्रॉपर्टी को मान बना सकते हैं:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

तो `L` तक सब `never` हैं, और अब `L` से आगे असली संख्याएँ मिल रही हैं। इसे `H` स्थान तक रिकर्सिव रूप से दोहराना है। इसलिए जाँचते हैं कि संचायक की लंबाई `H` के बराबर है या नहीं, और नहीं तो रिकर्शन:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

इस समय हमारे पास ऐसा टपल है जिसमें `L` स्थान तक `never` टाइप और `H` स्थान तक असली संख्याएँ हैं। अब बस लंबाई `H` के बराबर होने पर बना हुआ संचायक लौटाना है:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

लेकिन संचायक में आख़िरी आइटम नहीं है। इसलिए `length` का मान भी टपल में जोड़ते हैं:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

अब ज़रूरी टपल हमारे पास है। इसमें `0` से `L` तक `never` टाइप और `L` से `H` तक संख्याएँ हैं। यूनियन में `never` टाइप को अनदेखा किया जाता है, इसलिए उसकी चिंता नहीं। अब बस `number` टाइप से लुकअप करके यूनियन लेना है:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

`Tuple` टाइप सहित पूरा हल:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

मुझे पता है, शुरू में यह सब समझना कठिन है। समय लें, कई बार पढ़ें, कोड के साथ चलें, और जल्दी ही समझ आ जाएगा।

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
