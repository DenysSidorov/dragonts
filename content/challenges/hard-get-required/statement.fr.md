Implémentez le type utilitaire avancé `GetRequired<T>`, qui conserve tous les champs obligatoires

Par exemple

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```
