Implémentez le type String to Union. Le type prend un argument chaîne. Le résultat doit être une union des lettres fournies

Par exemple

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```
