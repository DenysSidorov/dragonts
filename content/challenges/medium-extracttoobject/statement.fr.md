Implémentez un type qui extrait la valeur d’une propriété vers l’interface. Le type prend deux arguments. Le résultat doit être un objet avec les valeurs de cette propriété, elle-même un objet.

  Par exemple

```ts
type Test = { id: '1', myProp: { foo: '2' }}
type Result = ExtractToObject<Test, 'myProp'> // expected to be { id: '1', foo: '2' }
```
