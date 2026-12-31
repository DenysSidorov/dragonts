Implemente o tipo String to Union. O tipo recebe um argumento de string. O resultado deve ser uma união das letras recebidas

Por exemplo

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```
