[カリー化](https://en.wikipedia.org/wiki/Currying)とは、複数の引数を取る関数を、引数を 1 つずつ取る関数の連なりに変換する手法です。

しかし日常では、動的な引数のカリー化もよく使われます。たとえば `Function.bind(this, [...params])` API です。

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

そこで `Currying 1` をもとに、動的な引数に対応したバージョンが必要になります:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

この課題では、`DynamicParamsCurrying` は 0 個以上の引数を持つ関数を受け取ることがあり、正しく型付けする必要があります。返される関数は 1 つ以上の引数を受け取れます。すべての引数がそろったら、元の関数の戻り値の型を正しく返さなければなりません。
