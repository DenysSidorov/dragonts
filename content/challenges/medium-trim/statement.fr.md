Implémentez `Trim<T>`, qui prend un type chaîne exact et renvoie une nouvelle chaîne sans les espaces des deux extrémités.

Par exemple

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```
