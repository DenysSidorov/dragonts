オブジェクトとそのサブオブジェクトのすべてのプロパティを、再帰的に変更可能にするジェネリック型 DeepMutable<T> を実装してください。

例

```ts
type X = {
  readonly a: () => 1
  readonly b: string
  readonly c: {
    readonly d: boolean
    readonly e: {
      readonly g: {
        readonly h: {
          readonly i: true
          readonly j: "s"
        }
        readonly k: "hello"
      }
    }
  }
}

type Expected = {
  a: () => 1
  b: string
  c: {
    d: boolean
    e: {
      g: {
        h: {
          i: true
          j: "s"
        }
        k: "hello"
      }
    }
  }
}

type Todo = DeepMutable<X> // should be same as `Expected`
```

この課題では、オブジェクトだけを扱うと仮定してかまいません。配列、関数、クラスなどを考慮する必要はありません。とはいえ、できるだけ多くのケースに対応して、自分の力を試すこともできます。
