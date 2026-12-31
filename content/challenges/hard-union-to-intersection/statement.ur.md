ایڈوانسڈ یوٹیلیٹی ٹائپ `UnionToIntersection<U>` بنائیں

مثال کے طور پر

```ts
type I = UnionToIntersection<'foo' | 42 | true> // expected to be 'foo' & 42 & true
```
