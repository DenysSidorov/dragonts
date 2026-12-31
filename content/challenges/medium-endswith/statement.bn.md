`EndsWith<T, U>` তৈরি করুন, যা দুটি নির্দিষ্ট স্ট্রিং টাইপ নেয় এবং জানায় `T` কি `U` দিয়ে শেষ হয়

উদাহরণস্বরূপ:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```
