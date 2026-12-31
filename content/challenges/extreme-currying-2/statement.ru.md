[Каррирование](https://en.wikipedia.org/wiki/Currying) — это приём, который превращает функцию с несколькими аргументами в последовательность функций, каждая из которых принимает один аргумент.

Но на практике часто каррируют и динамические аргументы, например через API `Function.bind(this, [...params])`.

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

Поэтому на основе `Currying 1` нам нужна версия с динамическими аргументами:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

В этой задаче `DynamicParamsCurrying` может принимать функцию с нулём или более аргументов, и её нужно правильно типизировать. Возвращаемая функция может принимать не менее одного аргумента. Когда все аргументы переданы, она должна правильно возвращать тип результата исходной функции.
