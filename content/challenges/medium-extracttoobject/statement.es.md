Implementa un tipo que extraiga a la interfaz el valor de una propiedad. El tipo recibe dos argumentos. El resultado debe ser un objeto con los valores de esa propiedad, que es a su vez un objeto.

  Por ejemplo

```ts
type Test = { id: '1', myProp: { foo: '2' }}
type Result = ExtractToObject<Test, 'myProp'> // expected to be { id: '1', foo: '2' }
```
