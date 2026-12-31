Implementa el genérico integrado Parameters<T> sin usarlo.

Por ejemplo:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```
