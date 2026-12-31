Implementa un tipo que añada un campo nuevo a la interfaz. El tipo recibe tres argumentos. El resultado debe ser un objeto con el campo nuevo.

Por ejemplo

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```
