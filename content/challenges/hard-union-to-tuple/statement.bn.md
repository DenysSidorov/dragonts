টাইপ `UnionToTuple` তৈরি করুন, যা ইউনিয়নকে টাপলে রূপান্তর করে।

আমরা জানি, ইউনিয়নে কোনো ক্রম নেই, কিন্তু টাপলে আছে। তাই ইউনিয়ন তৈরি বা রূপান্তরের সময় তার সদস্যদের মধ্যে কোনো ক্রম বজায় থাকবে বলে ধরে নেওয়া উচিত নয়।

তাই এই চ্যালেঞ্জে **ফলাফল টাপলে উপাদানের যেকোনো বিন্যাসই গ্রহণযোগ্য**।

আপনার টাইপ নিচের দুটি টাইপের যেকোনো একটিতে পৌঁছাবে, কিন্তু তাদের ইউনিয়নে ***নয়***!

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

অথবা

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

এটি সব গ্রহণযোগ্য টাপলের ইউনিয়ন হওয়া উচিত নয়...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

আবার ইউনিয়ন সংকুচিতও হতে পারে, অর্থাৎ কিছু টাইপ অন্যদের শুষে নিতে পারে (বা অন্যদের মধ্যে মিশে যেতে পারে), আর তা ঠেকানোর উপায় নেই। নিচের উদাহরণ দেখুন:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
