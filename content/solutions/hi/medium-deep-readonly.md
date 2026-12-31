---
id: 9
title: Deep Readonly
lang: hi
level: medium
tags: readonly object-keys deep
origin: ghaiklor
---

## चुनौती

एक जेनेरिक `DeepReadonly<T>` बनाएँ, जो ऑब्जेक्ट की हर प्रॉपर्टी को, और रिकर्सिव रूप से उसके अंदर के ऑब्जेक्ट को भी, readonly बना दे।

इस चुनौती में आप मान सकते हैं कि हमारा काम केवल ऑब्जेक्ट से है। ऐरे, फ़ंक्शन, क्लास आदि पर ध्यान देने की ज़रूरत नहीं है। फिर भी आप ज़्यादा से ज़्यादा मामले सँभालकर ख़ुद को चुनौती दे सकते हैं।

उदाहरण के लिए:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```

## हल

इस चुनौती में हमें वही [`Readonly<T>`](./easy-readonly.md) टाइप बनाना है। फ़र्क बस इतना है कि इसे रिकर्सिव बनाना है।

क्लासिक से शुरू करते हैं और सामान्य [`Readonly<T>`](./easy-readonly.md) टाइप बनाते हैं:

```ts
type DeepReadonly<T> = { readonly [P in keyof T]: T[P] };
```

लेकिन जैसा आप जानते हैं, यह टाइप सब कुछ read-only नहीं बनाता, केवल वे फ़ील्ड जो गहराई में नहीं हैं। वजह यह है कि जब `T[P]` प्रिमिटिव नहीं बल्कि ऑब्जेक्ट होता है, तो वह ज्यों का त्यों चला जाता है और उसकी प्रॉपर्टी read-only नहीं बनतीं।

इसलिए `T[P]` की जगह `DeepReadonly<T>` का रिकर्सिव इस्तेमाल करना है। हाँ, रिकर्शन में आधार स्थिति को न भूलें।

एल्गोरिदम सरल है। अगर `T[P]` ऑब्जेक्ट है, तो `DeepReadonly` के साथ और गहरे जाते हैं, नहीं तो `T[P]` लौटाते हैं:

```ts
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, unknown>
    ? DeepReadonly<T[P]>
    : T[P];
};
```

## संदर्भ

- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
