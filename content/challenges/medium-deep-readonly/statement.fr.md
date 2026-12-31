Implémentez un générique `DeepReadonly<T>` qui met en readonly toutes les propriétés d’un objet et, récursivement, celles de ses sous-objets.

Vous pouvez supposer que ce défi ne concerne que les objets. Les tableaux, fonctions, classes, etc. n’ont pas à être pris en compte. Vous pouvez néanmoins vous mettre au défi en couvrant autant de cas que possible.

Par exemple :

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```
