---
id: 5140
title: Trunc
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

文字列または数値を受け取り、小数部分の桁を取り除いて整数部分を返す ```Math.trunc``` の型バージョンを実装してください。

例:

```typescript
type A = Trunc<12.34> // 12
```

## 解答

数値が文字列であれば、小数点より前の部分を取得するのは簡単です。文字列をドットで分割し、最初の部分を取得するだけです。

TypeScript の Template Literal 型のおかげで、これは簡単です。まず、実装すべき最初の型から始めます:

```typescript
type Trunc<T> = any;
```

数値を受け取る型パラメータが 1 つあります。先ほど述べたとおり、文字列を分割すれば最初の部分を簡単に取得できるので、数値を文字列に変換する必要があります:

```typescript
type Trunc<T> = `${T}`;
```

「Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined」というエラーが出ます。これを修正するために、型パラメータ `T` にジェネリック制約を加え、入力を数値と文字列だけに制限します:

```typescript
type Trunc<T extends number | string> = `${T}`;
```

これで、数値の文字列表現が得られました。次に、Conditional 型を使って、文字列にドットが含まれるかを確認できます。含まれる場合は、それぞれの部分を推論します:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

この確認により、ドットがある場合とない場合を区別できます。

ドットがある場合は、ドットより前の部分が型パラメータ `R` に入るので、ドットより後ろの部分を無視して、それを返せます:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

では、文字列にドットがない場合は何を返せばよいでしょうか？ 切り捨てるものが何もないということなので、入力の型をそのまま返します:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

これで、解答の執筆時点のすべてのテストケースに合格します！

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
