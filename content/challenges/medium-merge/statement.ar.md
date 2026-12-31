ادمج نوعين في نوع جديد. تتجاوز مفاتيح النوع الثاني مفاتيح النوع الأول.

على سبيل المثال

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
