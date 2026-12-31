`StartsWith<T, U>` তৈরি করুন, যা দুটি নির্দিষ্ট স্ট্রিং টাইপ নেয় এবং জানায় `T` কি `U` দিয়ে শুরু হয়

উদাহরণস্বরূপ

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```
