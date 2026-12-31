टाइप सिस्टम में Python जैसा `any` फ़ंक्शन बनाएँ। टाइप एक ऐरे लेता है और अगर उसका कोई भी एलिमेंट सत्य हो तो `true` लौटाता है। अगर ऐरे खाली हो, तो `false` लौटाएँ।

उदाहरण के लिए:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```
