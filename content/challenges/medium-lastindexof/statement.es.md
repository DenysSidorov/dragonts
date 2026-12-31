Implementa la versión de tipos de ```Array.lastIndexOf```: ```LastIndexOf<T, U>``` recibe un array ```T``` y cualquier ```U```, y devuelve el índice del último ```U``` en el array ```T```

Por ejemplo:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```
