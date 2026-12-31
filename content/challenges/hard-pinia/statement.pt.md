Crie uma função no nível dos tipos semelhante à biblioteca [Pinia](https://github.com/posva/pinia). Você não precisa implementar a função de verdade, só acrescentar os tipos.

### Visão geral

Esta função recebe um único parâmetro, do tipo objeto. O objeto contém 4 propriedades:

- `id`: apenas uma string (obrigatória)
- `state`: uma função que retorna um objeto como estado da store (obrigatória)
- `getters`: um objeto com métodos semelhantes aos valores computados do Vue ou aos getters do Vuex, com detalhes abaixo (opcional)
- `actions`: um objeto com métodos que podem ter efeitos colaterais e modificar o estado, com detalhes abaixo (opcional)

### Getters

Quando você define uma store assim:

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

Deve usá-la assim:

```typescript
store.getSomething
```

em vez de:

```typescript
store.getSomething()  // error
```

Além disso, os getters podem acessar o estado e outros getters por meio de `this`, mas o estado é somente leitura.

### Actions

Quando você define uma store assim:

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

Para usá-las, basta chamá-las:

```typescript
const returnValue = store.doSideEffect()
```

As ações podem retornar qualquer valor ou nada, e podem receber qualquer número de parâmetros de tipos diferentes. Os tipos dos parâmetros e o tipo de retorno não podem ser perdidos, ou seja, a verificação de tipos deve funcionar no local da chamada.

O estado pode ser acessado e modificado por meio de `this`. Os getters podem ser acessados por meio de `this`, mas são somente leitura.
