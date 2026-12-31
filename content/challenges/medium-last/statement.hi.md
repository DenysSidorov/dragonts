> इस चुनौती के लिए TypeScript 4.0 की सलाह दी जाती है

एक जेनेरिक `Last<T>` बनाएँ, जो ऐरे `T` ले और उसका आख़िरी एलिमेंट लौटाए।

उदाहरण के लिए

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```
