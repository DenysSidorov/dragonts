Renvoie true si tous les éléments de la liste sont égaux au second paramètre, false s’il y a la moindre différence.

Par exemple

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
