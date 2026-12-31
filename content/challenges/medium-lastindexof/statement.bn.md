`Array.lastIndexOf`-এর টাইপ সংস্করণ তৈরি করুন। `LastIndexOf<T, U>` অ্যারে `T` ও যেকোনো `U` নেয় এবং অ্যারে `T`-তে শেষ `U`-এর ইনডেক্স ফেরত দেয়

উদাহরণস্বরূপ:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```
