Implemente uma versão simplificada da tipagem no estilo do Vue.

Com uma função chamada `SimpleVue` (semelhante a `Vue.extend` ou `defineComponent`), o tipo de `this` dentro de computed e methods deve ser inferido corretamente.

Neste desafio, supomos que SimpleVue recebe como único argumento um objeto com os campos `data`, `computed` e `methods`:

- `data` é uma função simples que retorna um objeto exposto no contexto `this`, mas dentro dela não há acesso aos outros valores computados nem aos métodos.

- `computed` é um objeto de funções que recebem o contexto como `this`, fazem algum cálculo e retornam o resultado. Os resultados devem ser expostos no contexto como simples valores de retorno, e não como funções.

- `methods` é um objeto de funções que também recebem o contexto como `this`. Os métodos podem acessar os campos expostos por `data` e `computed`, assim como outros `methods`. A diferença em relação a `computed` é que os `methods` são expostos como funções, do jeito que são.

O tipo do valor retornado por `SimpleVue` pode ser arbitrário.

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
