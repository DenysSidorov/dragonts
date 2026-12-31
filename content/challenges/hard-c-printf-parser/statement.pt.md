Na linguagem C há uma função chamada `printf`, que permite imprimir algo com formatação. Assim:

```c
printf("The result is %d.", 42);
```

Este desafio pede que você analise a string de entrada e extraia os marcadores de formato, como `%d` e `%f`. Por exemplo, se a entrada for `"The result is %d."`, o resultado será a tupla `['dec']`.

Esta é a correspondência:

```typescript
type ControlsMap = {
  c: 'char',
  s: 'string',
  d: 'dec',
  o: 'oct',
  h: 'hex',
  f: 'float',
  p: 'pointer',
}
```
