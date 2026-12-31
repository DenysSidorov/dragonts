Implementa el tipo String to Union. Recibe un argumento de cadena. El resultado debe ser una unión de las letras recibidas

Por ejemplo

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```
