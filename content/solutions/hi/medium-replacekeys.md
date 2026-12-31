---
id: 1130
title: ReplaceKeys
lang: hi
level: medium
tags: object-keys
origin: ghaiklor
---

## चुनौती

टाइप ReplaceKeys बनाएँ, जो यूनियन टाइप की कुंजियाँ बदले। अगर किसी टाइप में वह कुंजी न हो, तो उसे छोड़ दें। टाइप तीन आर्ग्युमेंट लेता है।

उदाहरण के लिए:

```ts
type NodeA = {
  type: "A"
  name: string
  flag: number
}

type NodeB = {
  type: "B"
  id: number
  flag: number
}

type NodeC = {
  type: "C"
  name: string
  flag: number
}

type Nodes = NodeA | NodeB | NodeC

type ReplacedNodes = ReplaceKeys<
  Nodes,
  "name" | "flag",
  { name: number; flag: string }
> // {type: 'A', name: number, flag: string} | {type: 'B', id: number, flag: string} | {type: 'C', name: number, flag: string} // would replace name from string to number, replace flag from number to string.

type ReplacedNotExistKeys = ReplaceKeys<Nodes, "name", { aa: number }> // {type: 'A', name: never, flag: number} | NodeB | {type: 'C', name: never, flag: number} // would replace name to never
```

## हल

हमारे पास इंटरफ़ेस का यूनियन है, जिन पर चलकर उनकी कुंजियाँ बदलनी हैं। यहाँ वितरणशीलता और मैप्ड टाइप ज़रूर मदद करेंगे।

शुरुआत इस बात से करता हूँ कि TypeScript में मैप्ड टाइप भी वितरणशील हैं। यानी हम इंटरफ़ेस की कुंजियों पर चलने वाला मैप्ड टाइप लिख सकते हैं और साथ ही यूनियन पर वितरण भी मिलेगा। लेकिन जल्दबाज़ी न करें, थोड़ा समझाता हूँ।

आप जानते हैं कि यूनियन लेने वाला कंडीशनल टाइप लिखने पर वह यूनियन के एलिमेंट पर चलता है। पिछली चुनौतियों में इससे बहुत मदद मिली। जब भी आप `U extends any ? U[] : never` जैसा कुछ लिखते हैं, तो असल में सत्य वाली शाखा में हर बार `U`, यूनियन `U` का एक एलिमेंट बन जाता है।

यही मैप्ड टाइप पर भी लागू है। हम टाइप पैरामीटर की कुंजियों पर चलने वाला मैप्ड टाइप लिखते हैं, और असल में वह पूरे यूनियन पर नहीं, यूनियन के एक-एक एलिमेंट पर चलता है।

तो सबसे सरल से शुरू करते हैं। (वितरणशीलता की बदौलत) यूनियन `U` के सभी एलिमेंट लेते हैं, हर एलिमेंट की कुंजियों पर चलते हैं और कॉपी लौटाते हैं।

```typescript
type ReplaceKeys<U, T, Y> = { [P in keyof U]: U[P] };
```

इस तरह टाइप पैरामीटर `U` में जो आया, उसकी बस कॉपी मिली। अब `T` और `Y` में मौजूद कुंजियाँ छाँटनी हैं।

पहले जाँचेंगे कि मौजूदा प्रॉपर्टी बदली जाने वाली कुंजियों की सूची (टाइप पैरामीटर `T`) में है या नहीं।

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? never : never;
};
```

अगर है, तो डेवलपर ने उस कुंजी को बदलने को कहा है और नया टाइप दिया है। लेकिन पक्का नहीं कि वह कुंजी वहाँ सच में है। इसलिए जाँचना है कि वही प्रॉपर्टी `Y` की कुंजियों में है या नहीं।

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? never : never) : never;
};
```

दोनों शर्तें सत्य हों, तो हमें वह कुंजी और उसका नया टाइप पता है। इसलिए `Y` में दिया गया टाइप लौटाते हैं।

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : never;
};
```

लेकिन जब कुंजी टाइप पैरामीटर `T` में तो है पर टाइप पैरामीटर `Y` में नहीं, तब (चुनौती के अनुसार) `never` लौटाना है। आख़िरी मामला वह है जब कुंजी न `T` में है, न `Y` में। तब बदलना छोड़ देते हैं और मूल इंटरफ़ेस में जो टाइप है वही लेते हैं।

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : U[P];
};
```

वितरणशील मैप्ड टाइप से हल सचमुच पढ़ने में आसान हो गया। इनके बिना `U` पर चलने के लिए कंडीशनल टाइप लगाने पड़ते, और उनकी सत्य वाली शाखा के अंदर मैप्ड टाइप।

## संदर्भ

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
