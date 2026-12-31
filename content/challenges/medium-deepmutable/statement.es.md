Implementa un genérico DeepMutable<T> que haga mutables todas las propiedades de un objeto y, de forma recursiva, las de sus subobjetos.

Por ejemplo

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

En este reto puedes suponer que solo tratamos con objetos. No hace falta tener en cuenta arrays, funciones, clases, etc. Aun así, puedes ponerte a prueba cubriendo tantos casos como sea posible.
