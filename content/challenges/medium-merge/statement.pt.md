Una dois tipos em um novo tipo. As chaves do segundo tipo substituem as do primeiro.

Por exemplo

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```
