ایک ٹپل ٹائپ `T` دیا گیا ہے جس میں صرف سٹرنگ ٹائپ ہیں، اور ایک ٹائپ `U`۔ ریکرسو طور پر ایک آبجیکٹ بنائیں۔

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```
