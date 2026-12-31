Implémentez un type qui ajoute un nouveau champ à l’interface. Le type prend trois arguments. Le résultat doit être un objet avec le nouveau champ.

Par exemple

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```
