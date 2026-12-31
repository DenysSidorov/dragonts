---
id: 7
title: Readonly
lang: hi
level: easy
tags: built-in readonly object-keys
origin: ghaiklor
---

## चुनौती

बिल्ट-इन जेनेरिक `Readonly<T>` को उसका इस्तेमाल किए बिना बनाएँ।

ऐसा टाइप बनाता है जिसमें T की सभी प्रॉपर्टी readonly होती हैं, यानी बने हुए टाइप की प्रॉपर्टी को दोबारा असाइन नहीं किया जा सकता।

उदाहरण के लिए:

```ts
interface Todo {
  title: string
  description: string
}

const todo: MyReadonly<Todo> = {
  title: "Hey",
  description: "foobar"
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
```

## हल

हमें ऑब्जेक्ट की सभी प्रॉपर्टी को केवल पढ़ने योग्य (read-only) बनाना है। इसलिए सभी प्रॉपर्टी पर चलकर उनमें एक मॉडिफ़ायर जोड़ना होगा।

यहाँ हम सामान्य [मैप्ड टाइप](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) इस्तेमाल करेंगे, कुछ ख़ास नहीं। टाइप की हर प्रॉपर्टी के लिए हम उसकी कुंजी लेते हैं और उसमें `readonly` मॉडिफ़ायर जोड़ते हैं:

```ts
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
```

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
