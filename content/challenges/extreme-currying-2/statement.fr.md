La [curryfication](https://en.wikipedia.org/wiki/Currying) est la technique qui consiste à convertir une fonction prenant plusieurs arguments en une suite de fonctions prenant chacune un seul argument.

Mais au quotidien, il est également courant de curryfier des arguments dynamiques, par exemple avec l’API `Function.bind(this, [...params])`.

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

Ainsi, à partir de `Currying 1`, il nous faut la version à arguments dynamiques :

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

Dans ce défi, `DynamicParamsCurrying` peut prendre une fonction ayant zéro argument ou plus, et vous devez la typer correctement. La fonction renvoyée peut accepter au moins un argument. Une fois tous les arguments fournis, elle doit donner correctement le type de retour de la fonction d’origine.
