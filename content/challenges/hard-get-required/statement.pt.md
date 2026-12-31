Implemente o tipo utilitário avançado `GetRequired<T>`, que mantém todos os campos obrigatórios

Por exemplo

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```
