Retorna true se todos os elementos da lista forem iguais ao segundo parâmetro e false se houver alguma diferença.

Por exemplo

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
