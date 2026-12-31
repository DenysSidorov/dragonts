Implémentez un générique DeepMutable<T> qui rend modifiables toutes les propriétés d’un objet et, récursivement, celles de ses sous-objets.

Par exemple

```ts
type X = {
  readonly a: () => 1
  readonly b: string
  readonly c: {
    readonly d: boolean
    readonly e: {
      readonly g: {
        readonly h: {
          readonly i: true
          readonly j: "s"
        }
        readonly k: "hello"
      }
    }
  }
}

type Expected = {
  a: () => 1
  b: string
  c: {
    d: boolean
    e: {
      g: {
        h: {
          i: true
          j: "s"
        }
        k: "hello"
      }
    }
  }
}

type Todo = DeepMutable<X> // should be same as `Expected`
```

Vous pouvez supposer que ce défi ne concerne que les objets. Les tableaux, fonctions, classes, etc. n’ont pas à être pris en compte. Vous pouvez néanmoins vous mettre au défi en couvrant autant de cas que possible.
