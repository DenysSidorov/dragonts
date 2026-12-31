ایڈوانسڈ یوٹیلیٹی ٹائپ `GetRequired<T>` بنائیں جو تمام لازمی فیلڈ رکھے

مثال کے طور پر

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```
