Implemente a versão de tipos de ```Array.lastIndexOf```: ```LastIndexOf<T, U>``` recebe um array ```T``` e qualquer ```U```, e retorna o índice do último ```U``` no array ```T```

Por exemplo:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```
