> এই চ্যালেঞ্জে TypeScript 4.0 ব্যবহারের পরামর্শ দেওয়া হচ্ছে

জেনেরিক `Last<T>` তৈরি করুন, যা অ্যারে `T` নেয় এবং তার শেষ উপাদান ফেরত দেয়।

উদাহরণস্বরূপ

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```
