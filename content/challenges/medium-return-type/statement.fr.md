Implémentez le générique intégré `ReturnType<T>` sans l’utiliser.

Par exemple

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```
