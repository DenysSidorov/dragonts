Реализуйте тип Subtraction, то есть ` - ` из JavaScript, с помощью BuildTuple.

Если уменьшаемое меньше вычитаемого, результатом должен быть `never`.

Это простая версия.

Например

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```
