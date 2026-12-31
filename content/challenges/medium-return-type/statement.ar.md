نفّذ النوع العام المدمج `ReturnType<T>` دون استخدامه.

على سبيل المثال

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```
