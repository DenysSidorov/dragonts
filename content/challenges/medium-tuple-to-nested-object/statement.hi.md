केवल स्ट्रिंग टाइप वाला टपल टाइप `T` और एक टाइप `U` दिया गया है। रिकर्सिव रूप से एक ऑब्जेक्ट बनाएँ।

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```
