Lodash.without-এর টাইপ সংস্করণ তৈরি করুন। Without<T, U> অ্যারে T এবং সংখ্যা বা অ্যারে U নেয় এবং U-এর উপাদান ছাড়া অ্যারে ফেরত দেয়।

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```
