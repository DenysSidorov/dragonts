جتنے چاہیں ٹائپ ملا کر ایک نیا ٹائپ بنائیں۔ اگر کلیدیں ملتی ہوں تو ان کی قدریں یونین میں ملا دیں۔

مثال کے طور پر:

```ts
type Foo = { a: 1; b: 2 }
type Bar = { a: 2 }
type Baz = { c: 3 }

type Result = MergeAll<[Foo, Bar, Baz]> // expected to be { a: 1 | 2; b: 2; c: 3 }
```
