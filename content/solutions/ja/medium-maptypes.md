---
id: 5821
title: MapTypes
lang: ja
level: medium
tags: map object utils
origin: ghaiklor
---

## 課題

オブジェクト T の型を、次の構造を持つ型 R で定義された別の型に変換する `MapTypes<T, R>` を実装してください

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### 例:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

ユーザーが型のユニオンを渡すこともある点に注意してください:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

その型がマッピングに存在しない場合は、そのままにしてください:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## 解答

この課題に出てくるのはオブジェクト型です。つまり、Mapped 型の出番です！ オブジェクトを走査し、値の型を別の型にマッピングする必要があります。

実装すべき空の型から始めましょう:

```typescript
type MapTypes<T, R> = any;
```

型パラメータ `T` にはマッピングするオブジェクト型が、`R` にはマッピングが入っています。マッピングのインターフェースを、型パラメータ `R` のジェネリック制約として定義しましょう:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

実際にマッピングする前に、入力の型 `T` をコピーする単純な Mapped 型から始めましょう:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

オブジェクト型を「コピー」する型ができたので、マッピングを加えていきます。まず課題の仕様に従って、値の型が `mapFrom` の型と一致するかを確認しましょう:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

一致した場合は、値の型を `mapTo` の型に置き換える必要があります:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

一致しない場合は、仕様に従って、値の型をマッピングせずに返します:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

この時点で、ユニオンに関するものを除くすべてのテストケースに合格します。課題の仕様には、マッピングをオブジェクトのユニオンとして指定できると書かれています。

そのため、マッピング自体も走査する必要があります。まず `R['mapTo']` を Conditional 型に置き換えましょう。TypeScript の Conditional 型は分配的で、ユニオンの各要素を走査します。ただし、それが適用されるのは Conditional 型の先頭にある型だけです。そこで、型パラメータ `R` から始めて、値の型と一致するかを確認します:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

Distributive Conditional 型が `R` を走査し、値の型 `T[P]` と一致するものがあれば、そのマッピングを返します:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
