`TrimRight<T>` बनाएँ, जो सटीक स्ट्रिंग टाइप ले और अंत के ख़ाली स्पेस हटाकर नई स्ट्रिंग लौटाए।

उदाहरण के लिए:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```
