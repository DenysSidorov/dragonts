Lodash.intersection का टाइप संस्करण थोड़े अंतर के साथ बनाएँ। Intersection<T> एक ऐरे T लेता है जिसमें कई ऐरे या यूनियन सहित किसी भी टाइप के एलिमेंट हों, और एक नया यूनियन लौटाता है जिसमें इंटरसेक्शन के सभी एलिमेंट हों।

```ts
type Res = Intersection<[[1, 2], [2, 3], [2, 2]]>; // expected to be 2
type Res1 = Intersection<[[1, 2, 3], [2, 3, 4], [2, 2, 3]]>; // expected to be 2 | 3
type Res2 = Intersection<[[1, 2], [3, 4], [5, 6]]>; // expected to be never
type Res3 = Intersection<[[1, 2, 3], [2, 3, 4], 3]>; // expected to be 3
type Res4 = Intersection<[[1, 2, 3], 2 | 3 | 4, 2 | 3]>; // expected to be 2 | 3
type Res5 = Intersection<[[1, 2, 3], 2, 3]>; // expected to be never
```
