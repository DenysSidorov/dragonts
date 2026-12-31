文字列型だけを含むタプル型 ```T``` と型 ```U``` が与えられたとき、オブジェクトを再帰的に構築してください。

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```
