Implementa en el sistema de tipos una función `any` como la de Python. El tipo recibe un array y devuelve `true` si algún elemento es verdadero. Si el array está vacío, devuelve `false`.

Por ejemplo:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```
