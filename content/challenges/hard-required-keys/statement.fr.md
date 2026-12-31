Implémentez le type utilitaire avancé `RequiredKeys<T>`, qui réunit toutes les clés obligatoires dans une union.

Par exemple

```ts
type Result = RequiredKeys<{ foo: number; bar?: string }>;
// expected to be “foo”
```
