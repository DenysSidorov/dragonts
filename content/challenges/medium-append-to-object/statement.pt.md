Implemente um tipo que acrescenta um novo campo à interface. O tipo recebe três argumentos. O resultado deve ser um objeto com o novo campo.

Por exemplo

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```
