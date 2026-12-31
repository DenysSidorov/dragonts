Implémentez le type intégré `Exclude<T, U>`

> Exclure de `T` les types assignables à `U`

Par exemple :

```ts
type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```
