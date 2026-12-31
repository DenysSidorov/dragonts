---
id: 1097
title: IsUnion
lang: hi
level: medium
tags: union
origin: ghaiklor
---

## चुनौती

टाइप `IsUnion` बनाएँ, जो इनपुट टाइप `T` ले और बताए कि `T` यूनियन टाइप में हल होता है या नहीं।

उदाहरण के लिए:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

## हल

ऐसी चुनौतियाँ देखकर मुझे हमेशा झुंझलाहट होती है। क्योंकि ऐसे टाइप के लिए कोई सामान्य हल नहीं है। कोई बिल्ट-इन या अंदरूनी टाइप भी नहीं है जिसे हम ले सकें।

इसलिए रचनात्मक होकर जो उपलब्ध है उसी से काम चलाना है। पहले सोचते हैं कि यूनियन क्या हैं और वे क्या दिखाते हैं।

जब आप सादा टाइप देते हैं, जैसे `string`, तो वह `string` के अलावा कुछ और नहीं होगा। लेकिन जब आप यूनियन देते हैं, जैसे `string | number`, तो आपको `string` और `number` के संभव मानों का समुच्चय मिलता है।

सादे टाइप विकल्पों का समुच्चय नहीं दिखाते, जबकि यूनियन दिखाते हैं। सादे टाइप पर वितरणशील ढंग से चलने का कोई मतलब नहीं, पर यूनियन पर है।

और यही वह मुख्य अंतर है जिससे पता चल सकता है कि टाइप यूनियन है या नहीं। अगर `T` यूनियन नहीं है, तो उस पर वितरणशील ढंग से चलने से कुछ नहीं बदलता। लेकिन यूनियन हो, तो बहुत कुछ बदल जाता है।

TypeScript में एक शानदार सुविधा है: वितरणशील कंडीशनल टाइप। जब आप `T extends string ? true : false` लिखते हैं और `T` एक यूनियन है, तो शर्त बाँटकर लगाई जाती है। मोटे तौर पर यह यूनियन के हर एलिमेंट के लिए अलग कंडीशनल टाइप जैसा दिखता है।

```typescript
type IsString<T> = T extends string ? true : false;

// For example, we provide type T = string | number
// It is the same as this
type IsStringDistributive = string extends string
  ? true
  : false | number extends string
  ? true
  : false;
```

समझ रहे हैं मैं किधर जा रहा हूँ? अगर टाइप `T` यूनियन है, तो वितरणशील कंडीशनल टाइप से हम यूनियन को बाँटकर उसकी तुलना इनपुट टाइप `T` से कर सकते हैं। अगर दोनों एक जैसे हैं, तो यह यूनियन नहीं है। लेकिन यूनियन हो, तो वे एक जैसे नहीं होंगे, क्योंकि `string`, `string | number` को extend नहीं करता और `number` भी `string | number` को extend नहीं करता।

चलिए अब बनाना शुरू करते हैं! पहले इनपुट टाइप `T` की कॉपी बनाएँगे, ताकि इनपुट टाइप `T` बिना बदले बना रहे। बाद में दोनों की तुलना करेंगे।

```typescript
type IsUnion<T, C = T> = never;
```

कंडीशनल टाइप लगाने से हमें वितरणशील व्यवहार मिलता है। कंडीशनल टाइप की “true” शाखा के अंदर हमें यूनियन का हर आइटम मिलेगा।

```typescript
type IsUnion<T, C = T> = T extends C ? never : never;
```

अब सबसे ज़रूरी हिस्सा: आइटम की तुलना मूल इनपुट टाइप `T` से करना। अगर दोनों टाइप एक जैसे हैं, तो वितरण हुआ ही नहीं, यानी यह यूनियन नहीं है, इसलिए `false`। नहीं तो वितरण हुआ, और हम यूनियन के एक आइटम की तुलना पूरे यूनियन से कर रहे हैं, यानी यह यूनियन है, इसलिए `true`।

```typescript
type IsUnion<T, C = T> = T extends C ? ([C] extends [T] ? false : true) : never;
```

हो गया! बात साफ़ करने के लिए दिखाता हूँ कि वितरणशील कंडीशनल टाइप की “true” शाखा में `[C]` और `[T]` में क्या होता है।

जब हम यूनियन नहीं देते, जैसे `string`, तो दोनों में एक ही टाइप होता है। मतलब यह यूनियन नहीं है; हम `false` लौटाते हैं।

```typescript
[T] = [string][C] = [string];
```

लेकिन अगर हम यूनियन दें, जैसे `string | number`, तो दोनों में अलग टाइप होते हैं। हमारी कॉपी `C` में ऐसा टपल है जिसके अंदर यूनियन है, जबकि `T` में वितरणशील कंडीशनल टाइप की बदौलत टपल का यूनियन है, इसलिए यह यूनियन है।

```typescript
[T] = [string] | [number]
[C] = [string | number]
```

## संदर्भ

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-3.html#tuple-types)
