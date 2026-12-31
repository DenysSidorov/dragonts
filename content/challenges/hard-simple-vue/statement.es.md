Implementa una versión simplificada del tipado al estilo de Vue.

Con una función llamada `SimpleVue` (similar a `Vue.extend` o `defineComponent`), se debe inferir correctamente el tipo de `this` dentro de computed y methods.

En este reto suponemos que SimpleVue recibe como único argumento un objeto con los campos `data`, `computed` y `methods`:

- `data` es una función simple que devuelve un objeto que se expone en el contexto `this`, pero desde ella no se puede acceder a los valores computados ni a los métodos.

- `computed` es un objeto de funciones que reciben el contexto como `this`, hacen algún cálculo y devuelven el resultado. Los resultados deben exponerse en el contexto como simples valores de retorno, no como funciones.

- `methods` es un objeto de funciones que también reciben el contexto como `this`. Los métodos pueden acceder a los campos expuestos por `data` y `computed`, así como a otros `methods`. La diferencia con `computed` es que los `methods` se exponen como funciones, tal cual.

El tipo del valor que devuelve `SimpleVue` puede ser arbitrario.

```ts
const instance = SimpleVue({
  data() {
    return {
      firstname: 'Type',
      lastname: 'Challenges',
      amount: 10,
    }
  },
  computed: {
    fullname() {
      return this.firstname + ' ' + this.lastname
    }
  },
  methods: {
    hi() {
      alert(this.fullname.toLowerCase())
    }
  }
})
```
