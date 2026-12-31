---
id: 14
title: First of Array
lang: hi
level: easy
tags: array
origin: ghaiklor
---

## चुनौती

एक जेनेरिक `First<T>` बनाएँ जो ऐरे `T` लेता है और उसके पहले एलिमेंट का टाइप लौटाता है।

उदाहरण के लिए:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```

## हल

सबसे पहले दिमाग़ में आता है कि लुकअप टाइप इस्तेमाल करके बस `T[0]` लिख दें:

```ts
type First<T extends any[]> = T[0];
```

लेकिन एक सीमांत मामला सँभालना ज़रूरी है। अगर हम खाली ऐरे दें, तो `T[0]` काम नहीं करेगा, क्योंकि उसमें कोई एलिमेंट नहीं है।

इसलिए ऐरे के पहले एलिमेंट तक पहुँचने से पहले जाँचना होगा कि ऐरे खाली तो नहीं है। इसके लिए हम TypeScript के [कंडीशनल टाइप](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) इस्तेमाल कर सकते हैं।

इनके पीछे का विचार सीधा है। अगर टाइप को शर्त वाले टाइप में असाइन किया जा सकता है, तो वह “true” शाखा में जाता है, नहीं तो “false” शाखा में।

हम जाँचेंगे कि ऐरे खाली है या नहीं। खाली हो तो कुछ नहीं लौटाएँगे, नहीं तो ऐरे का पहला एलिमेंट लौटाएँगे:

```ts
type First<T extends any[]> = T extends [] ? never : T[0];
```

## संदर्भ

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
