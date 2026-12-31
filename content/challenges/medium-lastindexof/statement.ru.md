Реализуйте типовую версию ```Array.lastIndexOf```: ```LastIndexOf<T, U>``` принимает массив ```T``` и любой ```U``` и возвращает индекс последнего ```U``` в массиве ```T```

Например:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```
