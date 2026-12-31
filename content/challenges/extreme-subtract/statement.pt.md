Implemente o tipo Subtraction, equivalente a ` - ` no JavaScript, usando BuildTuple.

Se o minuendo for menor que o subtraendo, o resultado deve ser `never`.

É uma versão simples.

Por exemplo

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```
