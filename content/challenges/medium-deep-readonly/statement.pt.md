Implemente um genérico `DeepReadonly<T>` que torna readonly todas as propriedades de um objeto e, recursivamente, as dos seus subobjetos.

Você pode supor que neste desafio só lidamos com objetos. Arrays, funções, classes e assim por diante não precisam ser considerados. Mesmo assim, você pode se desafiar cobrindo o maior número possível de casos.

Por exemplo:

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
