Implémentez le générique intégré Parameters<T> sans l’utiliser.

Par exemple :

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```
