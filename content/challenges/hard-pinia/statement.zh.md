创建一个类型层面的函数，其类型与 [Pinia](https://github.com/posva/pinia) 库类似。你不需要真正实现函数，只需添加类型。

### 概述

该函数只接收一个参数，其类型是对象。该对象包含 4 个属性：

- `id`：只是一个字符串（必填）
- `state`：一个函数，返回作为 store 状态的对象（必填）
- `getters`：一个带有方法的对象，类似于 Vue 的计算属性或 Vuex 的 getters，详情见下文（可选）
- `actions`：一个带有方法的对象，这些方法可以产生副作用并修改状态，详情见下文（可选）

### Getters

当你像这样定义一个 store 时：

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

你应该这样使用它：

```typescript
store.getSomething
```

而不是：

```typescript
store.getSomething()  // error
```

此外，getters 可以通过 `this` 访问状态和其他 getters，但状态是只读的。

### Actions

当你像这样定义一个 store 时：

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

使用时直接调用即可：

```typescript
const returnValue = store.doSideEffect()
```

Actions 可以返回任意值，也可以不返回任何内容，还可以接收任意数量、不同类型的参数。参数类型和返回类型不能丢失，也就是说，在调用处必须能进行类型检查。

可以通过 `this` 访问和修改状态。也可以通过 `this` 访问 getters，但它们是只读的。
