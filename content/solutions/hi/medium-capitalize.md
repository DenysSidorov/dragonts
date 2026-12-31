---
id: 110
title: Capitalize
lang: hi
level: medium
tags: template-literal
origin: ghaiklor
---

## चुनौती

`Capitalize<T>` बनाएँ, जो स्ट्रिंग का पहला अक्षर बड़ा करे और बाकी को वैसा ही रहने दे।

उदाहरण के लिए

```ts
type capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
```

## हल

पहले मुझे चुनौती समझ नहीं आई। स्ट्रिंग लिटरल टाइप में अक्षर बड़े करने का कोई सामान्य हल हम नहीं बना सकते। बिल्ट-इन टाइप `Capitalize` से तो यह बिल्कुल सीधा है:

```ts
type MyCapitalize<S extends string> = Capitalize<S>;
```

मुझे लगता है कि इरादा यह नहीं था। बिल्ट-इन `Capitalize` नहीं ले सकते, सामान्य हल भी नहीं बना सकते। तो इनके बिना अक्षर बड़े कैसे करें? शब्दकोश (dictionary) से, और कैसे!

हल को सरल रखने के लिए मैंने केवल ज़रूरी अक्षर, यानी `f`, का शब्दकोश बनाया:

```ts
interface CapitalizedChars {
  f: "F";
}
```

शब्दकोश तैयार है, अब टाइप का पहला अक्षर infer करते हैं। हम कंडीशनल टाइप और इन्फ़रेंस वाली वही जानी-मानी बनावट इस्तेमाल करते हैं:

```ts
type Capitalize<S> = S extends `${infer C}${infer T}` ? C : S;
```

अब टाइप पैरामीटर `C` में पहला अक्षर है। जाँचना है कि वह हमारे शब्दकोश में है या नहीं। अगर है, तो शब्दकोश से बड़ा अक्षर लौटाते हैं, नहीं तो पहला अक्षर बिना बदले लौटाते हैं:

```ts
interface CapitalizedChars {
  f: "F";
}
type Capitalize<S> = S extends `${infer C}${infer T}`
  ? `${C extends keyof CapitalizedChars ? CapitalizedChars[C] : C}${T}`
  : S;
```

## संदर्भ

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
