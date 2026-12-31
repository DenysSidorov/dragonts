Implementa el tipo Subtraction, que equivale a ` - ` en JavaScript, usando BuildTuple.

Si el minuendo es menor que el sustraendo, debe ser `never`.

Es una versión sencilla.

Por ejemplo

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```
