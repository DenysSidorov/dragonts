Реализуйте встроенный обобщённый тип Parameters<T>, не используя его.

Например:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```
