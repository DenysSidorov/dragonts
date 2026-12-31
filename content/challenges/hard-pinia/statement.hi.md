टाइप स्तर पर एक फ़ंक्शन बनाएँ, जिसके टाइप [Pinia](https://github.com/posva/pinia) लाइब्रेरी जैसे हों। फ़ंक्शन को सच में लागू करने की ज़रूरत नहीं है, केवल टाइप जोड़ने हैं।

### परिचय

यह फ़ंक्शन केवल एक पैरामीटर लेता है, जिसका टाइप ऑब्जेक्ट है। ऑब्जेक्ट में 4 प्रॉपर्टी हैं:

- `id` - केवल एक स्ट्रिंग (अनिवार्य)
- `state` - एक फ़ंक्शन, जो store की स्थिति के रूप में एक ऑब्जेक्ट लौटाता है (अनिवार्य)
- `getters` - Vue के computed मान या Vuex के getters जैसी मेथड वाला ऑब्जेक्ट, विवरण नीचे है (वैकल्पिक)
- `actions` - ऐसी मेथड वाला ऑब्जेक्ट जो साइड इफ़ेक्ट कर सकती हैं और स्थिति बदल सकती हैं, विवरण नीचे है (वैकल्पिक)

### Getters

जब आप store को इस तरह परिभाषित करते हैं:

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

तो उसे इस तरह इस्तेमाल करना चाहिए:

```typescript
store.getSomething
```

न कि इस तरह:

```typescript
store.getSomething()  // error
```

इसके अलावा, getters `this` के ज़रिए स्थिति और दूसरे getters तक पहुँच सकते हैं, लेकिन स्थिति केवल पढ़ी जा सकती है।

### Actions

जब आप store को इस तरह परिभाषित करते हैं:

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

इसका इस्तेमाल करने के लिए बस उसे बुलाना है:

```typescript
const returnValue = store.doSideEffect()
```

Actions कोई भी मान लौटा सकते हैं या कुछ भी नहीं, और अलग-अलग टाइप के कितने भी पैरामीटर ले सकते हैं। पैरामीटर के टाइप और रिटर्न टाइप खोने नहीं चाहिए, यानी कॉल करने वाली जगह पर टाइप की जाँच होनी चाहिए।

स्थिति को `this` के ज़रिए पढ़ा और बदला जा सकता है। Getters भी `this` के ज़रिए मिलते हैं, लेकिन वे केवल पढ़े जा सकते हैं।
