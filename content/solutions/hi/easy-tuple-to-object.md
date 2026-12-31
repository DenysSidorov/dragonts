---
id: 11
title: Tuple to Object
lang: hi
level: easy
tags: tuple
origin: ghaiklor
---

## चुनौती

दिए गए ऐरे को एक ऑब्जेक्ट टाइप में बदलें। कुंजी और मान दोनों दिए गए ऐरे से होने चाहिए।

उदाहरण के लिए:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```

## हल

हमें ऐरे के सभी मान लेकर उन्हें नए ऑब्जेक्ट की कुंजियाँ और मान बनाना है।

इंडेक्स्ड टाइप से यह आसान है। `T[number]` से हम ऐरे के मान पा सकते हैं। मैप्ड टाइप की मदद से हम `T[number]` के उन मानों पर चलकर ऐसा नया टाइप लौटा सकते हैं जिसमें कुंजी और मान `T[number]` के टाइप हों:

```ts
type TupleToObject<T extends readonly PropertyKey[]> = { [K in T[number]]: K };
```

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
