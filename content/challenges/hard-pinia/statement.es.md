Crea una función a nivel de tipos cuyos tipos sean similares a los de la biblioteca [Pinia](https://github.com/posva/pinia). No hace falta implementar la función, solo añadir los tipos.

### Descripción general

Esta función recibe un solo parámetro de tipo objeto. El objeto contiene 4 propiedades:

- `id`: una simple cadena (obligatoria)
- `state`: una función que devuelve un objeto como estado del store (obligatoria)
- `getters`: un objeto con métodos, similares a los valores computados de Vue o a los getters de Vuex; los detalles están más abajo (opcional)
- `actions`: un objeto con métodos que pueden tener efectos secundarios y modificar el estado; los detalles están más abajo (opcional)

### Getters

Cuando defines un store así:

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

Y debes usarlo así:

```typescript
store.getSomething
```

en lugar de:

```typescript
store.getSomething()  // error
```

Además, los getters pueden acceder al estado y a otros getters mediante `this`, pero el estado es de solo lectura.

### Actions

Cuando defines un store así:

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

Para usarlas, basta con llamarlas:

```typescript
const returnValue = store.doSideEffect()
```

Las acciones pueden devolver cualquier valor o no devolver nada, y pueden recibir cualquier número de parámetros de distintos tipos. No se pueden perder los tipos de los parámetros ni el de retorno, es decir, la comprobación de tipos debe funcionar en el lugar de la llamada.

Se puede acceder al estado y modificarlo mediante `this`. También se puede acceder a los getters mediante `this`, pero son de solo lectura.
