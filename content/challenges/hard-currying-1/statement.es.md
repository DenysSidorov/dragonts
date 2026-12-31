> Para este reto se recomienda TypeScript 4.0

La [currificación](https://en.wikipedia.org/wiki/Currying) es la técnica de convertir una función que recibe varios argumentos en una secuencia de funciones que reciben un solo argumento cada una.

Por ejemplo:

```ts
const add = (a: number, b: number) => a + b
const three = add(1, 2)

const curriedAdd = Currying(add)
const five = curriedAdd(2)(3)
```

La función que se pasa a `Currying` puede tener varios argumentos y debes tiparla correctamente.

En este reto, la función currificada solo acepta un argumento cada vez. Cuando se hayan asignado todos, debe devolver su resultado.
