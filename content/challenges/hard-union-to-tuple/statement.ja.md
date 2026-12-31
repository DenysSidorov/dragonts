ユニオンをタプルに変換する型 `UnionToTuple` を実装してください。

ご存じのとおり、ユニオンは順序を持たない構造ですが、タプルは順序を持ちます。つまり、ユニオンが作られたり変換されたりするとき、メンバーの間で何らかの順序が保たれると仮定すべきではありません。

そのためこの課題では、**出力のタプルの要素はどのような順列でもかまいません**。

あなたの型は次の 2 つの型のどちらか一方に解決されなければならず、それらのユニオンになっては***いけません***！

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

または

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

ありうるすべてのタプルのユニオンになってもいけません...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

また、ユニオンはまとまってしまうことがあります。つまり、ある型が別の型を吸収したり、別の型に吸収されたりすることがあり、それを防ぐ方法はありません。次の例を見てください:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
