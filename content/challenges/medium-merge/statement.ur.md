دو ٹائپ ملا کر ایک نیا ٹائپ بنائیں۔ دوسرے ٹائپ کی کلیدیں پہلے ٹائپ کی کلیدوں پر حاوی ہوتی ہیں۔

مثال کے طور پر

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```
