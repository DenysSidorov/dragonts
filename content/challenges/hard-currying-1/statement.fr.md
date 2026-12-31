> TypeScript 4.0 est recommandé pour ce défi

La [curryfication](https://en.wikipedia.org/wiki/Currying) est la technique qui consiste à convertir une fonction prenant plusieurs arguments en une suite de fonctions prenant chacune un seul argument.

Par exemple :

```ts
const add = (a: number, b: number) => a + b
const three = add(1, 2)

const curriedAdd = Currying(add)
const five = curriedAdd(2)(3)
```

La fonction passée à `Currying` peut avoir plusieurs arguments ; vous devez la typer correctement.

Dans ce défi, la fonction curryfiée n’accepte qu’un argument à la fois. Une fois tous les arguments fournis, elle doit renvoyer son résultat.
