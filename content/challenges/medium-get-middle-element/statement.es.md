Obtén el elemento central del array implementando un método `GetMiddleElement`; el resultado se representa con un array

> Si la longitud del array es impar, devuelve el elemento central
> Si la longitud del array es par, devuelve los dos elementos centrales

Por ejemplo

```ts
  type simple1 = GetMiddleElement<[1, 2, 3, 4, 5]>, // expected to be [3]
  type simple2 = GetMiddleElement<[1, 2, 3, 4, 5, 6]> // expected to be [3, 4]
```
