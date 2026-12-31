Vue جیسی ٹائپنگ کا ایک سادہ ورژن بنائیں۔

`SimpleVue` نام کے فنکشن کے ساتھ (جو `Vue.extend` یا `defineComponent` جیسا ہے) computed اور methods کے اندر `this` کا ٹائپ درست infer ہونا چاہیے۔

اس چیلنج میں ہم مانتے ہیں کہ SimpleVue واحد آرگیومنٹ کے طور پر `data`، `computed` اور `methods` فیلڈ والا آبجیکٹ لیتا ہے،

- `data` ایک سادہ فنکشن ہے جو ایسا آبجیکٹ لوٹاتا ہے جو سیاق `this` پر ظاہر ہوتا ہے، لیکن اس کے اندر سے دوسری computed قدروں یا میتھڈ تک نہیں پہنچا جا سکتا۔

- `computed` ایسے فنکشنوں کا آبجیکٹ ہے جو سیاق کو `this` کے طور پر لیتے ہیں، کچھ حساب کرتے ہیں اور نتیجہ لوٹاتے ہیں۔ نتائج سیاق پر فنکشن نہیں بلکہ سادہ لوٹائی گئی قدروں کے طور پر ظاہر ہونے چاہییں۔

- `methods` بھی ایسے فنکشنوں کا آبجیکٹ ہے جو سیاق کو `this` کے طور پر لیتے ہیں۔ میتھڈ `data` اور `computed` کے فیلڈ اور دوسرے `methods` تک پہنچ سکتے ہیں۔ `computed` سے فرق یہ ہے کہ `methods` جوں کے توں فنکشن کے طور پر ظاہر ہوتے ہیں۔

`SimpleVue` کی لوٹائی ہوئی قدر کا ٹائپ کچھ بھی ہو سکتا ہے۔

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
