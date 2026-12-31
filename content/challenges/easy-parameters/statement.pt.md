Implemente o genérico embutido Parameters<T> sem usá-lo.

Por exemplo:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```
