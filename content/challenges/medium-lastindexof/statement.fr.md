Implémentez la version typée de ```Array.lastIndexOf``` : ```LastIndexOf<T, U>``` prend un tableau ```T``` et un ```U``` quelconque, et renvoie l’index du dernier ```U``` dans le tableau ```T```

Par exemple :

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```
