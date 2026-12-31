Implemente o tipo utilitário avançado `RequiredKeys<T>`, que reúne todas as chaves obrigatórias em uma união.

Por exemplo

```ts
type Result = RequiredKeys<{ foo: number; bar?: string }>;
// expected to be “foo”
```
