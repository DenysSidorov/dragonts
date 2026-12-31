---
id: 8
title: Readonly 2
lang: hi
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## चुनौती

एक जेनेरिक `MyReadonly2<T, K>` बनाएँ, जो दो टाइप आर्ग्युमेंट `T` और `K` ले।

`K`, `T` की उन प्रॉपर्टी का समूह बताता है जिन्हें Readonly बनाना है। जब `K` न दिया जाए, तो सभी प्रॉपर्टी readonly होनी चाहिए, जैसे सामान्य `Readonly<T>` में।

उदाहरण के लिए

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

const todo: MyReadonly2<Todo, 'title' | 'description'> = {
  title: "Hey",
  description: "foobar",
  completed: false,
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
todo.completed = true // OK
```

## हल

यह चुनौती [`Readonly<T>`](./easy-readonly.md) चुनौती का अगला भाग है। लगभग सब कुछ वही है, बस एक नया टाइप पैरामीटर `K` जोड़ना है, ताकि बता सकें कि ठीक कौन-सी प्रॉपर्टी read-only बनानी हैं।

सबसे सरल हल से शुरू करते हैं: जब `K` खाली समुच्चय है और कुछ भी read-only नहीं बनाना। बस `T` लौटाते हैं:

```ts
type MyReadonly2<T, K> = T;
```

अब वह मामला सँभालना है जब `K` में प्रॉपर्टी दी गई हों। `&` ऑपरेटर से [दोनों टाइप का इंटरसेक्शन](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) बना सकते हैं: एक पहले वाला `T`, और दूसरा read-only प्रॉपर्टी वाला टाइप:

```ts
type MyReadonly2<T, K> = T & { readonly [P in K]: T[P] };
```

हल जैसा दिखता है, लेकिन कंपाइल त्रुटि मिलती है: “Type ‘P’ cannot be used to index type ‘T’”। बात सही है, हमने `K` पर सीमा नहीं लगाई। वह “`T` की कोई भी कुंजी” होनी चाहिए:

```ts
type MyReadonly2<T, K extends keyof T> = T & { readonly [P in K]: T[P] };
```

अब काम करता है? नहीं! हमने वह मामला नहीं सँभाला जब `K` दिया ही न जाए। तब हमारे टाइप को सामान्य `Readonly<T>` जैसा व्यवहार करना चाहिए। इसके लिए टाइप पैरामीटर `K` का डिफ़ॉल्ट “`T` की सभी कुंजियाँ” रखते हैं:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = T & {
  readonly [P in K]: T[P];
};
```

ऊपर का हल TypeScript 4.5+ में काम नहीं करता, क्योंकि पुराना व्यवहार TypeScript का एक बग था, जो [microsoft/TypeScript#45122](https://github.com/microsoft/TypeScript/issues/45122) में दर्ज हुआ और [microsoft/TypeScript#45263](https://github.com/microsoft/TypeScript/pull/45263) में ठीक हुआ।

इंटरसेक्शन का मतलब “और” है, इसलिए `{readonly a: string} & {a: string}` को `{a: string}` के बराबर होना चाहिए, यानी प्रॉपर्टी `a` पढ़ी भी जा सके और लिखी भी। TypeScript 4.5 से पहले इसका व्यवहार उल्टा और गलत था: अगर इंटरसेक्शन के किसी सदस्य में प्रॉपर्टी `readonly` थी, तो अंतिम ऑब्जेक्ट में भी वह `readonly` होती थी। इसी वजह से ऊपर का हल काम नहीं करता।

इसे ठीक करने के लिए हम कुंजियाँ हटा देते हैं:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = Omit<T, K> & {
  readonly [P in K]: T[P];
};
```

## संदर्भ

- [Intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Using type parameters in generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)
