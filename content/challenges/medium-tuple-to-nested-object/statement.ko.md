문자열 타입만 담긴 튜플 타입 ```T```와 타입 ```U```가 주어지면 재귀적으로 객체를 만드세요.

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```
