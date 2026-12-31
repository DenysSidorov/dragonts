---
id: 2793
title: Mutable
lang: hi
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## चुनौती

जेनेरिक `Mutable<T>` बनाएँ, जो `T` की सभी प्रॉपर्टी को बदलने योग्य (readonly नहीं) बना दे।

उदाहरण के लिए

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```

## हल

फिर से ऐसी चुनौती जो, मेरी राय में, medium श्रेणी में नहीं होनी चाहिए। मैंने इसे बिना किसी दिक़्क़त के हल कर लिया। ख़ैर, हम सभी हल कर रहे हैं, तो परेशान क्यों हों।

हम जानते हैं कि ऑब्जेक्ट की प्रॉपर्टी पर read-only मॉडिफ़ायर वाला एक टाइप होता है। यही मॉडिफ़ायर हमने कुछ समय पहले [Readonly चुनौती](./easy-readonly.md) में इस्तेमाल किया था। लेकिन इस बार हमें इसे टाइप से हटाने को कहा गया है।

सबसे सरल चीज़ से शुरू करते हैं, मैप्ड टाइप से टाइप को ज्यों का त्यों कॉपी करते हैं:

```typescript
type Mutable<T> = { [P in keyof T]: T[P] };
```

अब यह read-only मॉडिफ़ायर सहित `T` की कॉपी है। इन्हें कैसे हटाएँ? याद करें कि पिछली चुनौतियों में इन्हें जोड़ने के लिए हमने मैप्ड टाइप में बस `readonly` शब्द जोड़ा था:

```typescript
type Mutable<T> = { readonly [P in keyof T]: T[P] };
```

TypeScript अपने आप `readonly` के आगे `+` मान लेता है, यानी हम प्रॉपर्टी में मॉडिफ़ायर जोड़ना चाहते हैं। लेकिन हमें उसे हटाना है, इसलिए इसकी जगह `-` इस्तेमाल कर सकते हैं:

```typescript
type Mutable<T> = { -readonly [P in keyof T]: T[P] };
```

इस तरह हमने ऐसा टाइप बनाया जो प्रॉपर्टी से read-only मॉडिफ़ायर हटा देता है।

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
