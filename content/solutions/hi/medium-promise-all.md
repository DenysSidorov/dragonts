---
id: 20
title: Promise.all
lang: hi
level: medium
tags: array built-in
origin: ghaiklor
---

## चुनौती

`PromiseAll` फ़ंक्शन को टाइप दें, जो PromiseLike ऑब्जेक्ट का ऐरे लेता है। लौटाया गया मान `Promise<T>` होना चाहिए, जहाँ `T` पूरे हुए परिणामों का ऐरे है।

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```

## हल

मेरी राय में दिलचस्प चुनौती है। इसे एक-एक क़दम समझाता हूँ।

सबसे सरल हल से शुरू करते हैं: `Promise<T>` लौटाने वाला फ़ंक्शन। आख़िर `Promise<T>` ही लौटाना है, जहाँ `T` पूरे हुए प्रॉमिस के टाइप का ऐरे है:

```ts
declare function PromiseAll<T>(values: T): Promise<T>;
```

अब सोचते हैं कि पूरे हुए प्रॉमिस के टाइप कैसे निकालें। शुरुआत इस बात से कि `values` एक ऐरे है। इसे टाइप में दिखाते हैं। [वैरिएडिक टपल टाइप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) से उसके टाइप खोल सकते हैं, जिससे एलिमेंट के साथ काम आसान हो जाए:

```ts
declare function PromiseAll<T extends unknown[]>(values: [...T]): Promise<T>;
```

उफ़, कंपाइल त्रुटि मिली: “Argument of type ‘readonly [1, 2, 3]’ is not assignable to parameter of type ‘[1, 2, 3]’.“। वजह यह है कि हमने `values` पैरामीटर में `readonly` मॉडिफ़ायर की उम्मीद नहीं की थी। पैरामीटर में मॉडिफ़ायर जोड़कर इसे ठीक करते हैं:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T>;
```

अब हल एक टेस्ट पर काम भी करता है। वजह यह है कि उस टेस्ट में प्रॉमिस नहीं हैं। हम `Promise<T>` लौटाते हैं, जहाँ `T` बस `values` पैरामीटर वाले टाइप का ऐरे है। लेकिन `values` में `Promise` आते ही सब बिगड़ जाता है।

वजह यह है कि हम `Promise` से टाइप अनरैप नहीं करते, उसे ज्यों का त्यों लौटा देते हैं। इसलिए `T` को ऐसे कंडीशनल टाइप से बदलते हैं जो जाँचे कि एलिमेंट सच में `Promise` है या नहीं। अगर है, तो अंदर का टाइप लौटाते हैं, नहीं तो टाइप बिना बदले:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T extends Promise<infer R> ? R : T>;
```

हल अब भी काम नहीं करता, क्योंकि `T` यूनियन नहीं, टपल है। इसलिए टपल के हर एलिमेंट पर चलकर जाँचना है कि मान `Promise` है या नहीं:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;
```

## संदर्भ

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
