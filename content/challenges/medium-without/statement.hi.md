Lodash.without का टाइप संस्करण बनाएँ। Without<T, U> ऐरे T और संख्या या ऐरे U लेता है और U के एलिमेंट के बिना ऐरे लौटाता है।

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```
