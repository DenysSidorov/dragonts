هل تعرف `lodash`؟ `Chunk` دالة مفيدة جدًا فيه، فلننفذها الآن. يقبل `Chunk<T, N>` معاملي نوع مطلوبين: يجب أن يكون `T` من نوع `tuple` وأن يكون `N` من نوع `عدد صحيح >=1`

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```
