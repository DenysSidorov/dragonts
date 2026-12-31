[Каррування](https://en.wikipedia.org/wiki/Currying) — це прийом перетворення функції з кількома аргументами на послідовність функцій, кожна з яких приймає один аргумент.

Але на практиці часто каррують і динамічні аргументи, наприклад через API `Function.bind(this, [...params])`.

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

Тож на основі `Currying 1` нам потрібна версія з динамічними аргументами:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

У цій задачі `DynamicParamsCurrying` може приймати функцію з нулем або більше аргументів, і її потрібно правильно типізувати. Повернена функція може приймати щонайменше один аргумент. Коли всі аргументи передано, вона має правильно повертати тип результату початкової функції.
