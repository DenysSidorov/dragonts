Implémentez un type `IsUnion` qui prend un type `T` et indique si `T` se résout en un type union.

Par exemple :

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```
