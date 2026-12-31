لديك نوع tuple هو `T` لا يحتوي إلا على نوع string، ونوع `U`، ابنِ كائنًا بشكل ذاتي.

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```
