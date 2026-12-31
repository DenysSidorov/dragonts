Implemente no sistema de tipos uma função `any` como a do Python. O tipo recebe um array e retorna `true` se algum elemento for verdadeiro. Se o array estiver vazio, retorne `false`.

Por exemplo:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```
