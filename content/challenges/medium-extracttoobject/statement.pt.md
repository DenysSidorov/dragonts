Implemente um tipo que extrai para a interface o valor de uma propriedade. O tipo recebe dois argumentos. O resultado deve ser um objeto com os valores dessa propriedade, que também é um objeto.

  Por exemplo

```ts
type Test = { id: '1', myProp: { foo: '2' }}
type Result = ExtractToObject<Test, 'myProp'> // expected to be { id: '1', foo: '2' }
```
