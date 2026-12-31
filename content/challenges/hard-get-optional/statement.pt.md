Implemente o tipo utilitário avançado `GetOptional<T>`, que mantém todos os campos opcionais

Por exemplo

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
