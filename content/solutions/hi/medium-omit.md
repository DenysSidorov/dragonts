---
id: 3
title: Omit
lang: hi
level: medium
tags: union built-in
origin: ghaiklor
---

## चुनौती

बिल्ट-इन जेनेरिक `Omit<T, K>` को उसका इस्तेमाल किए बिना बनाएँ।

`T` की सभी प्रॉपर्टी लेकर फिर `K` हटाकर एक टाइप बनाता है

उदाहरण के लिए

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyOmit<Todo, 'description' | 'title'>

const todo: TodoPreview = {
  completed: false,
}
```

## हल

यहाँ नया ऑब्जेक्ट टाइप लौटाना है, लेकिन बताई गई कुंजियों के बिना। साफ़ इशारा है कि [मैप्ड टाइप](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) इस्तेमाल करने हैं। ऑब्जेक्ट की हर प्रॉपर्टी को मैप करके नया टाइप बनाना है।

बुनियादी ब्लॉक से शुरू करते हैं और वही ऑब्जेक्ट बनाते हैं:

```ts
type MyOmit<T, K> = { [P in keyof T]: T[P] };
```

यहाँ हम `T` की सभी कुंजियों पर चलते हैं, उन्हें टाइप `P` में रखते हैं और नए ऑब्जेक्ट टाइप की कुंजी बनाते हैं, जबकि मान का टाइप `T[P]` का टाइप है।

इस तरह हम सभी कुंजियों पर चलते हैं, लेकिन जिनमें रुचि नहीं है उन्हें हटाना है। इसके लिए [“as” सिंटैक्स से कुंजी का टाइप रीमैप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) कर सकते हैं:

```ts
type MyOmit<T, K> = { [P in keyof T as P extends K ? never : P]: T[P] };
```

हम `T` की सभी प्रॉपर्टी मैप करते हैं, और अगर प्रॉपर्टी यूनियन `K` में है, तो उसकी कुंजी के रूप में “never” टाइप लौटाते हैं, नहीं तो ख़ुद कुंजी। इस तरह प्रॉपर्टी छाँटकर ज़रूरी ऑब्जेक्ट टाइप मिल जाता है।

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
