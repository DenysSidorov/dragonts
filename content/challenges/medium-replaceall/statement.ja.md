文字列`S`に含まれる部分文字列`From`を`To`に置き換える型`ReplaceAll<S, From, To>`を実装します。

例えば

```ts
type replaced = ReplaceAll<'t y p e s', ' ', ''>; // expected to be 'types'
```
