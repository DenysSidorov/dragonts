কেবল স্ট্রিং টাইপ থাকা টাপল টাইপ `T` ও একটি টাইপ `U` দেওয়া আছে। রিকার্সিভভাবে একটি অবজেক্ট তৈরি করুন।

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```
