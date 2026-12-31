---
id: 10
title: Tuple to Union
lang: hi
level: medium
tags: infer tuple union
origin: ghaiklor
---

## चुनौती

एक जेनेरिक `TupleToUnion<T>` बनाएँ, जो टपल के मानों को उनके यूनियन में बदले।

उदाहरण के लिए

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

## हल

हमें ऐरे के सभी एलिमेंट लेकर उन्हें यूनियन में बदलना है। अच्छी बात है कि TypeScript के टाइप सिस्टम में यह पहले से है: [लुकअप टाइप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)।

`T` के सभी एलिमेंट का यूनियन पाने के लिए `T[number]` इस्तेमाल कर सकते हैं:

```ts
type TupleToUnion<T> = T[number];
```

लेकिन त्रुटि मिलेगी: “Type ‘number’ cannot be used to index type ‘T’“। वजह यह है कि `T` पर ऐसी सीमा नहीं है जो कंपाइलर को बताए कि यह ऐरे है और इसे इंडेक्स किया जा सकता है। `extends unknown[]` जोड़कर इसे ठीक करते हैं:

```ts
type TupleToUnion<T extends unknown[]> = T[number];
```

## संदर्भ

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
