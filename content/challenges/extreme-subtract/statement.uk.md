Реалізуйте тип Subtraction, тобто ` - ` з JavaScript, за допомогою BuildTuple.

Якщо зменшуване менше за від’ємник, результатом має бути `never`.

Це проста версія.

Наприклад

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```
