[Currying](https://en.wikipedia.org/wiki/Currying) é a técnica de converter uma função que recebe vários argumentos em uma sequência de funções que recebem um único argumento cada.

Mas, no dia a dia, também é comum fazer currying de argumentos dinâmicos, por exemplo com a API `Function.bind(this, [...params])`.

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

Assim, com base em `Currying 1`, precisamos da versão com argumentos dinâmicos:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

Neste desafio, `DynamicParamsCurrying` pode receber uma função com zero ou mais argumentos, e você precisa tipá-la corretamente. A função retornada pode aceitar pelo menos um argumento. Quando todos os argumentos forem fornecidos, ela deve produzir corretamente o tipo de retorno da função original.
