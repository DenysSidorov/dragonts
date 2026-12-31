> इस चुनौती के लिए TypeScript 4.0 की सलाह दी जाती है

एक जेनेरिक `Pop<T>` बनाएँ, जो ऐरे `T` ले और आख़िरी एलिमेंट के बिना ऐरे लौटाए।

उदाहरण के लिए

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**अतिरिक्त**: क्या आप इसी तरह `Shift`, `Push` और `Unshift` भी बना सकते हैं?
