尽管 TypeScript 采用结构化类型系统，有时用标签标记某些类型会很方便，同时这些标签不应影响这些类型的值之间相互赋值。

例如，利用标签可以检查某个值是否按正确的顺序经过了所需函数的调用：

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

编写函数 `Tag<B, T extends string>`，它接受除 `null` 和 `undefined` 之外的类型 `B`，返回以字符串字面量类型 `T` 标记的类型。

带标签的类型必须能与对应的原始类型相互赋值：

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

给已带标签的类型再打标签时，新标签必须添加到该类型所有标签列表的末尾：

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

添加一些用于检查类型标签的函数。

`GetTags<B>` 获取类型 `B` 的所有标签列表：

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` 检查类型 `B` 是否带有标签 `T`（返回 `true` 或 `false`）：

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` 检查类型 `B` 是否依次带有元组 `T` 中的标签：

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` 检查类型 `B` 的所有标签列表是否与元组 `T` 完全相等：

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

最后，添加类型 `UnTag<B>`，用于移除类型 `B` 的所有标签：

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
