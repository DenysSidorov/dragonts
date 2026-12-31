ایڈوانسڈ یوٹیلیٹی ٹائپ `GetOptional<T>` بنائیں جو تمام اختیاری فیلڈ رکھے

مثال کے طور پر

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
