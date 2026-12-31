একটি জেনেরিক `First<T>` তৈরি করুন, যা অ্যারে `T` নেয় এবং তার প্রথম উপাদানের টাইপ ফেরত দেয়।

উদাহরণস্বরূপ:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```
