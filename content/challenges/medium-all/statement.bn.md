তালিকার সব উপাদান দেওয়া দ্বিতীয় প্যারামিটারের সমান হলে true ফেরত দেয়, কোনো অমিল থাকলে false।

উদাহরণস্বরূপ

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
