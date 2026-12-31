TypeScript は構造的型付けを採用していますが、一部の型にタグを付けておくと便利なことがあります。その際、タグがそれらの型の値どうしの代入を妨げないようにします。

たとえばタグを使うと、ある値が必要な関数の呼び出しを正しい順序で通ったかを確認できます:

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

`null` と `undefined` 以外の型 `B` を受け取り、文字列リテラル型 `T` でラベル付けした型を返す関数 `Tag<B, T extends string>` を書いてください。

ラベル付けされた型は、対応する元の型と相互に代入可能でなければなりません:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

すでにタグが付いている型にタグを付ける場合、新しいタグはその型のタグ一覧の末尾に追加されなければなりません:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

型のタグを確認するための関数をいくつか追加してください。

`GetTags<B>` は型 `B` のすべてのタグの一覧を取得します:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` は型 `B` にタグ `T` が付いているかを確認し、`true` または `false` を返します:

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` は型 `B` にタプル `T` のタグが連続して付いているかを確認します:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` は型 `B` のすべてのタグの一覧がタプル `T` と完全に等しいかを確認します:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

最後に、型 `B` からすべてのタグを取り除く型 `UnTag<B>` を追加してください:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
