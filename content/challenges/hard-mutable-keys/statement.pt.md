Implemente o tipo utilitário avançado MutableKeys<T>, que reúne em uma união todas as chaves mutáveis (não readonly).

Por exemplo:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
