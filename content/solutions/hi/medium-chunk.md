---
id: 4499
title: Chunk
lang: hi
level: medium
tags: tuple
origin: ghaiklor
---

## चुनौती

क्या आप `lodash` को जानते हैं? `Chunk` उसका एक बहुत उपयोगी फ़ंक्शन है, अब इसे बनाते हैं। `Chunk<T, N>` दो अनिवार्य टाइप पैरामीटर लेता है: `T` एक `टपल` होना चाहिए और `N` एक `पूर्णांक >=1` होना चाहिए

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## हल

यह चुनौती लोहे के चने चबाने जैसी थी। लेकिन अंत में मुझे ऐसा हल मिला जिसे, मेरी राय में, समझना आसान है। हम एक शुरुआती टाइप से शुरू करते हैं जो अनुबंध बताता है:

```typescript
type Chunk<T, N> = any;
```

हमें टपल के टुकड़े जमा करने हैं, इसलिए एक वैकल्पिक टाइप पैरामीटर `A` रखना ठीक लगता है, जो `N` आकार का टुकड़ा जमा करे। डिफ़ॉल्ट रूप से टाइप पैरामीटर `A` खाली टपल होगा:

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

अस्थायी टुकड़े के लिए खाली संचायक होने पर हम `T` को हिस्सों में बाँटना शुरू कर सकते हैं। हिस्से हैं टपल का पहला एलिमेंट और बाकी सब:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

टपल `T` के हिस्से मिलने के बाद हम जाँच सकते हैं कि संचायक का आकार ज़रूरत जितना है या नहीं। इसके लिए उसके टाइप की `length` प्रॉपर्टी देखते हैं। यह चलता है, क्योंकि टाइप पैरामीटर `A` पर जेनेरिक सीमा बताती है कि वह टपल है।

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

अगर संचायक खाली है या उसमें पर्याप्त आइटम नहीं हैं, तो ज़रूरी आकार होने तक `T` को काटते रहना है। इसके लिए नए संचायक के साथ `Chunk` टाइप को रिकर्सिव रूप से बुलाते हैं। इस संचायक में पिछला `A` और `T` का आइटम `H` डालते हैं:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

रिकर्सिव कॉल तब तक चलती है जब तक संचायक का आकार `N` न हो जाए। ठीक तभी संचायक `A` में सही आकार के साथ सभी एलिमेंट होते हैं। यह हमारा पहला टुकड़ा है, जिसे परिणाम में रखना है। इसलिए संचायक वाला नया टपल लौटाते हैं:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

ऐसा करने पर हम टपल `T` का बाकी हिस्सा छोड़ देते हैं। इसलिए परिणाम `[A]` में एक और रिकर्सिव कॉल जोड़नी है, जो संचायक को खाली करके वही प्रक्रिया फिर शुरू करे:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

रिकर्शन का यह जादू तब तक चलता है जब तक टपल `T` में एलिमेंट बचे हैं। जब न बचें, तो संचायक में जो बचा है उसे लौटा देते हैं। वजह यह है कि संचायक का आकार `N` से कम भी हो सकता है। तब उसे न लौटाने का मतलब है आइटम खो देना।

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

एक और मामला है जहाँ हम एलिमेंट `H` खो देते हैं: जब संचायक का आकार पूरा हो गया, लेकिन infer किया गया `H` छोड़ दिया गया। हमारे टुकड़ों से कुछ एलिमेंट ग़ायब हो जाते हैं, जो ठीक नहीं है। इसे ठीक करने के लिए, संचायक का आकार `N` होने पर एलिमेंट `H` को नहीं भूलना है:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

यह हल कुछ मामले सुलझाता है, जो बढ़िया है। लेकिन (रिकर्सिव कॉल की वजह से) `Chunk` टाइप टपल के अंदर टपल के अंदर टपल लौटाता है। इससे बचने के लिए `Chunk<[H, ...T], N>` में स्प्रेड जोड़ते हैं:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

सभी टेस्ट पास हो गए! हुर्रे... सिवाय खाली टपल वाले सीमांत मामले के। इसे जाँचने के लिए कंडीशनल टाइप जोड़ सकते हैं। अगर आधार स्थिति में संचायक खाली निकले, तो खाली टपल लौटाते हैं। नहीं तो पहले की तरह संचायक लौटाते हैं:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

टाइप सिस्टम में lodash का `.chunk()` फ़ंक्शन बनाने के लिए बस इतना ही चाहिए!

## संदर्भ

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
