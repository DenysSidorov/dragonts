---
id: 28333
title: PublicType
lang: hi
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## चुनौती

दिए गए टाइप `T` से वे कुंजियाँ हटाएँ जो `_` से शुरू होती हैं।

## हल

यहाँ नया ऑब्जेक्ट टाइप लौटाना है, लेकिन `_key` जैसी कुंजियों के बिना। यह इशारा है कि [मैप्ड टाइप](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) इस्तेमाल करने हैं। ऑब्जेक्ट की हर प्रॉपर्टी को मैप करके जाँचना है कि वह `_key` जैसी है या नहीं। अगर है, तो उसे हटा दें।

बुनियादी ब्लॉक से शुरू करते हैं और वही ऑब्जेक्ट बनाते हैं:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

यहाँ हम `T` की सभी कुंजियों पर चलते हैं, उन्हें टाइप `P` में रखते हैं और नए ऑब्जेक्ट टाइप की कुंजी बनाते हैं, जबकि मान का टाइप `T[P]` का टाइप है।

इस तरह हम सभी कुंजियों पर चलते हैं, लेकिन जिनमें रुचि नहीं है उन्हें हटाना है। इसके लिए [“as” सिंटैक्स से कुंजी का टाइप रीमैप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) कर सकते हैं और [टेम्पलेट लिटरल सिंटैक्स से](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) जाँच सकते हैं कि कुंजी `_` से शुरू होती है या नहीं:

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

हम `T` की सभी प्रॉपर्टी मैप करते हैं, और अगर प्रॉपर्टी `_ + K` है, तो उसकी कुंजी के रूप में `never` टाइप लौटाते हैं, नहीं तो ख़ुद कुंजी। इस तरह प्रॉपर्टी छाँटकर ज़रूरी ऑब्जेक्ट टाइप मिल जाता है।

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
