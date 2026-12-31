Array.join का टाइप संस्करण बनाएँ। Join<T, U> ऐरे T और स्ट्रिंग या संख्या U लेता है और U से जोड़ा गया ऐरे T लौटाता है।

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```
