Implémentez le type utilitaire avancé MutableKeys<T>, qui réunit dans une union toutes les clés modifiables (non readonly).

Par exemple :

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
