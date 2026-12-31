En el lenguaje C hay una función, `printf`, que permite imprimir algo con formato. Así:

```c
printf("The result is %d.", 42);
```

En este reto debes analizar la cadena de entrada y extraer los marcadores de formato, como `%d` y `%f`. Por ejemplo, si la entrada es `"The result is %d."`, el resultado es la tupla `['dec']`.

Esta es la correspondencia:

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
