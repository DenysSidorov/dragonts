Implementa un genérico `DeepReadonly<T>` que haga readonly todas las propiedades de un objeto y, de forma recursiva, las de sus subobjetos.

En este reto puedes suponer que solo tratamos con objetos. No hace falta tener en cuenta arrays, funciones, clases, etc. Aun así, puedes ponerte a prueba cubriendo tantos casos como sea posible.

Por ejemplo:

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
