La [currificación](https://en.wikipedia.org/wiki/Currying) es la técnica de convertir una función que recibe varios argumentos en una secuencia de funciones que reciben un solo argumento cada una.

Pero en el día a día también es habitual currificar argumentos dinámicos, por ejemplo con la API `Function.bind(this, [...params])`.

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

Por eso, partiendo de `Currying 1`, necesitamos la versión con argumentos dinámicos:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

En este reto, `DynamicParamsCurrying` puede recibir una función con cero o más argumentos, y debes tiparla correctamente. La función devuelta puede aceptar al menos un argumento. Cuando se hayan proporcionado todos los argumentos, debe producir correctamente el tipo de retorno de la función original.
