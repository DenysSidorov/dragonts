> TypeScript 4.0 é recomendado para este desafio

[Currying](https://en.wikipedia.org/wiki/Currying) é a técnica de converter uma função que recebe vários argumentos em uma sequência de funções que recebem um único argumento cada.

Por exemplo:

```ts
const add = (a: number, b: number) => a + b
const three = add(1, 2)

const curriedAdd = Currying(add)
const five = curriedAdd(2)(3)
```

A função passada para `Currying` pode ter vários argumentos, e você precisa tipá-la corretamente.

Neste desafio, a função com currying aceita só um argumento por vez. Quando todos os argumentos forem fornecidos, ela deve retornar o resultado.
