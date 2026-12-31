Implémentez le type utilitaire avancé `GetOptional<T>`, qui conserve tous les champs facultatifs

Par exemple

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
