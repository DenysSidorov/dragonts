Implementa el genérico integrado `ReturnType<T>` sin usarlo.

Por ejemplo

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```
