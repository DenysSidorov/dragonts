Devuelve true si todos los elementos de la lista son iguales al segundo parámetro, y false si hay alguna diferencia.

Por ejemplo

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
