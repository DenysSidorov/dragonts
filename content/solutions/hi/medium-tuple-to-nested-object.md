---
id: 3188
title: Tuple to Nested Object
lang: hi
level: medium
tags: array
origin: ghaiklor
---

## चुनौती

केवल स्ट्रिंग टाइप वाला टपल टाइप `T` और एक टाइप `U` दिया गया है। रिकर्सिव रूप से एक ऑब्जेक्ट बनाएँ।

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## हल

टपल की सामग्री infer करते हुए उस पर चलने से शुरू करते हैं।

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

अगर `T` खाली हो तो? तब टाइप `U` को ज्यों का त्यों लौटाते हैं।

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

चूँकि `object` की कुंजियाँ केवल `string` टाइप की हो सकती हैं, जाँचना है कि `F` स्ट्रिंग है या नहीं।

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

अगर `F` का टाइप `string` है, तो एक `object` बनाकर बचे हुए टपल पर रिकर्सिव रूप से चलना है। इस तरह पूरे टपल पर चलते हुए नेस्टेड ऑब्जेक्ट बनाते हैं, जब तक टपल की आख़िरी प्रविष्टि न आ जाए, जहाँ उसके टाइप के रूप में बस `U` लौटा देते हैं।

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
