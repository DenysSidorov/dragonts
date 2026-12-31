TypeScript 中有些概念无法用类型描述，但可以通过类型约束来表达。例如，你无法为正数定义一个类型，但可以检查某个数字字面量类型是否为正数。应用这类约束的模式之一是受约束的恒等函数（constrained identity function，CIF）。CIF 接受一个参数，推断其类型，执行额外检查，然后原样返回该参数。

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

编写一个 CIF `uniqueItems`，它接受由字面量组成的元组，并确保所有元素都是唯一的。你可以自由使用可变元组或 readonly 元组。

加分任务：给出有帮助的错误信息，而不是 `not assignable to never`。加分任务：只应把元组中重复的元素视为错误，而不是整个参数。
