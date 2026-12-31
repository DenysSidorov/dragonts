Implémentez le type `CheckRepeatedChars<T>`, qui indique si le type `T` contient des membres en double

Par exemple :

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```
