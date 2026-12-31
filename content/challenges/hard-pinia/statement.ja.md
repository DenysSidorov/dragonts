[Pinia](https://github.com/posva/pinia) ライブラリに似た型を持つ、型レベルの関数を作成してください。関数を実際に実装する必要はなく、型を付けるだけでかまいません。

### 概要

この関数は、オブジェクト型のパラメータを 1 つだけ受け取ります。オブジェクトには 4 つのプロパティがあります:

- `id` - ただの文字列（必須）
- `state` - ストアの状態となるオブジェクトを返す関数（必須）
- `getters` - Vue の算出プロパティや Vuex のゲッターに似たメソッドを持つオブジェクト。詳細は後述（省略可能）
- `actions` - 副作用を起こしたり状態を変更したりできるメソッドを持つオブジェクト。詳細は後述（省略可能）

### ゲッター

ストアを次のように定義した場合:

```typescript
const store = defineStore({
  // ...other required fields
  getters: {
    getSomething() {
      return 'xxx'
    }
  }
})
```

次のように使います:

```typescript
store.getSomething
```

次のようには使いません:

```typescript
store.getSomething()  // error
```

さらに、ゲッターは `this` を通して状態や他のゲッターにアクセスできますが、状態は読み取り専用です。

### アクション

ストアを次のように定義した場合:

```typescript
const store = defineStore({
  // ...other required fields
  actions: {
    doSideEffect() {
      this.xxx = 'xxx'
      return 'ok'
    }
  }
})
```

使うときは、呼び出すだけです:

```typescript
const returnValue = store.doSideEffect()
```

アクションは任意の値を返すことも、何も返さないこともでき、型の異なるパラメータをいくつでも受け取れます。パラメータの型と戻り値の型が失われてはいけません。つまり、呼び出し側で型チェックが働かなければなりません。

状態は `this` を通してアクセスし、変更できます。ゲッターにも `this` を通してアクセスできますが、読み取り専用です。
