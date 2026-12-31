Vue जैसी टाइपिंग का एक सरल संस्करण बनाएँ।

`SimpleVue` नाम का फ़ंक्शन (`Vue.extend` या `defineComponent` जैसा) देने पर computed और methods के अंदर `this` का टाइप सही infer होना चाहिए।

इस चुनौती में हम मानते हैं कि SimpleVue अपने एकमात्र आर्ग्युमेंट के रूप में `data`, `computed` और `methods` फ़ील्ड वाला ऑब्जेक्ट लेता है:

- `data` एक सरल फ़ंक्शन है, जो कॉन्टेक्स्ट `this` में दिखने वाला ऑब्जेक्ट लौटाता है, लेकिन इसके अंदर से दूसरे computed मान या मेथड तक पहुँच नहीं होती।

- `computed` फ़ंक्शन का एक ऑब्जेक्ट है, जो कॉन्टेक्स्ट को `this` के रूप में लेते हैं, कुछ गणना करते हैं और परिणाम लौटाते हैं। ये परिणाम कॉन्टेक्स्ट में फ़ंक्शन की जगह साधारण मानों के रूप में दिखने चाहिए।

- `methods` भी फ़ंक्शन का एक ऑब्जेक्ट है, जो कॉन्टेक्स्ट को `this` के रूप में लेते हैं। मेथड `data` और `computed` के फ़ील्ड के साथ-साथ दूसरे `methods` तक भी पहुँच सकती हैं। `computed` से अंतर यह है कि `methods` फ़ंक्शन के रूप में ही दिखते हैं।

`SimpleVue` के लौटाए मान का टाइप कुछ भी हो सकता है।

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
