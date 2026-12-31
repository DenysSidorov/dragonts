O traço de uma matriz quadrada é a soma dos elementos da sua diagonal principal. Porém, é difícil calcular a soma com o sistema de tipos. Para simplificar, vamos retornar os elementos da diagonal principal como uma união.

Por exemplo:

```ts
type Arr = [
  [1,2],
  [3,4]
]
type Test = Trace<Arr> // expected to be 1 | 4
```
