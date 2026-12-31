ایڈوانسڈ یوٹیلیٹی ٹائپ MutableKeys<T> بنائیں جو تمام قابلِ تبدیلی (جو readonly نہیں) کلیدیں یونین میں چنے۔

مثال کے طور پر:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
