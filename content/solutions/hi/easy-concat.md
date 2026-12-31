---
id: 533
title: Concat
lang: hi
level: easy
tags: array
origin: ghaiklor
---

## चुनौती

JavaScript के `Array.concat` फ़ंक्शन को टाइप सिस्टम में बनाएँ। टाइप दो आर्ग्युमेंट लेता है। परिणाम एक नया ऐरे होना चाहिए जिसमें इनपुट बाएँ से दाएँ क्रम में हों

उदाहरण के लिए:

```ts
type Result = Concat<[1], [2]> // expected to be [1, 2]
```

## हल

TypeScript में ऐरे के साथ काम करते समय कुछ स्थितियों में वैरिएडिक टपल टाइप अक्सर काम आते हैं। इनसे हम जेनेरिक स्प्रेड बना सकते हैं। मैं समझाने की कोशिश करता हूँ, साथ बने रहें।

JavaScript में दो ऐरे को जोड़ने का कोड देखिए:

```js
function concat(arr1, arr2) {
  return [...arr1, ...arr2];
}
```

हम स्प्रेड ऑपरेटर से `arr1` का सब कुछ लेकर दूसरे ऐरे में रख सकते हैं। यही `arr2` के साथ भी कर सकते हैं। मुख्य बात यह है कि यह ऐरे या टपल के एलिमेंट पर चलता है और उन्हें उस जगह रख देता है जहाँ स्प्रेड ऑपरेटर इस्तेमाल हुआ है।

वैरिएडिक टपल टाइप से हम यही व्यवहार टाइप सिस्टम में दिखा सकते हैं। अगर दो जेनेरिक ऐरे जोड़ने हैं, तो हम नया ऐरे लौटा सकते हैं जिसमें दोनों ऐरे स्प्रेड ऑपरेटर के पीछे हों:

```ts
type Concat<T, U> = [...T, ...U];
```

लेकिन हमें “A rest element type must be an array type.” त्रुटि मिलती है। कंपाइलर को यह बताकर इसे ठीक करते हैं कि ये टाइप ऐरे हैं:

```ts
type Concat<T extends unknown[], U extends unknown[]> = [...T, ...U];
```

## संदर्भ

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
