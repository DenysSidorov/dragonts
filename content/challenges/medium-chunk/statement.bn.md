আপনি কি `lodash` চেনেন? `Chunk` তার খুব কাজের একটি ফাংশন, এবার সেটি তৈরি করি। `Chunk<T, N>` দুটি আবশ্যক টাইপ প্যারামিটার নেয়: `T` হতে হবে `টাপল` আর `N` হতে হবে `পূর্ণসংখ্যা >=1`

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```
