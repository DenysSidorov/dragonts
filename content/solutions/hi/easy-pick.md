---
id: 4
title: Pick
lang: hi
level: easy
tags: union built-in
origin: ghaiklor
---

## चुनौती

बिल्ट-इन जेनेरिक `Pick<T, K>` को उसका इस्तेमाल किए बिना बनाएँ।

`T` से प्रॉपर्टी का समूह `K` चुनकर एक टाइप बनाता है

उदाहरण के लिए:

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyPick<Todo, 'title' | 'completed'>

const todo: TodoPreview = {
    title: 'Clean room',
    completed: false,
}
```

## हल

इस चुनौती को हल करने के लिए हमें लुकअप टाइप (Lookup Types) और मैप्ड टाइप (Mapped Types) चाहिए।

लुकअप टाइप से हम किसी टाइप में से नाम के ज़रिए दूसरा टाइप निकाल सकते हैं। यह कुंजी से ऑब्जेक्ट का मान पाने जैसा है।

मैप्ड टाइप से हम किसी टाइप की हर प्रॉपर्टी को नए टाइप में बदल सकते हैं।

इनके बारे में और पढ़ने और यह समझने के लिए कि ये क्या करते हैं, TypeScript की वेबसाइट देखें: [लुकअप टाइप](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types) और [मैप्ड टाइप](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)।

अब हम जानते हैं कि TypeScript में लुकअप टाइप और मैप्ड टाइप हैं। तो माँगा गया टाइप कैसे बनाएँ?

हमें यूनियन `K` से सब कुछ लेना है, उस पर चलना है, और ऐसा नया टाइप लौटाना है जिसमें केवल वही कुंजियाँ हों। मैप्ड टाइप ठीक यही करते हैं।

मानों के टाइप में कोई बदलाव नहीं होगा। लेकिन उन्हें मूल टाइप से लेना है, और यहीं लुकअप टाइप काम आता है:

```ts
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
```

हम कह रहे हैं, “`K` से सब कुछ लो, उसे `P` नाम दो और उसे हमारे नए ऑब्जेक्ट की नई कुंजी बनाओ, जिसके मान का टाइप इनपुट टाइप से लिया जाए।” शुरू में यह समझना कठिन है, इसलिए अगर कुछ समझ न आए, तो जानकारी दोबारा पढ़ें और एक-एक कदम करके दिमाग़ में बैठाएँ।

## संदर्भ

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
