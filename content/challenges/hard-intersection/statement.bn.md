Lodash.intersection-এর টাইপ সংস্করণ সামান্য পার্থক্যসহ তৈরি করুন। Intersection<T> একটি অ্যারে T নেয়, যাতে একাধিক অ্যারে বা ইউনিয়ন টাইপসহ যেকোনো টাইপের উপাদান থাকে, এবং একটি নতুন ইউনিয়ন ফেরত দেয় যাতে ইন্টারসেকশনের সব উপাদান থাকে।

```ts
type Res = Intersection<[[1, 2], [2, 3], [2, 2]]>; // expected to be 2
type Res1 = Intersection<[[1, 2, 3], [2, 3, 4], [2, 2, 3]]>; // expected to be 2 | 3
type Res2 = Intersection<[[1, 2], [3, 4], [5, 6]]>; // expected to be never
type Res3 = Intersection<[[1, 2, 3], [2, 3, 4], 3]>; // expected to be 3
type Res4 = Intersection<[[1, 2, 3], 2 | 3 | 4, 2 | 3]>; // expected to be 2 | 3
type Res5 = Intersection<[[1, 2, 3], 2, 3]>; // expected to be never
```
