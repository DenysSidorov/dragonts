ٹائپ کی سطح پر ایک فنکشن بنائیں جس کے ٹائپ [Pinia](https://github.com/posva/pinia) لائبریری جیسے ہوں۔ فنکشن کو حقیقت میں بنانے کی ضرورت نہیں، صرف ٹائپ شامل کرنے ہیں۔

### جائزہ

یہ فنکشن صرف ایک پیرامیٹر لیتا ہے جس کا ٹائپ آبجیکٹ ہے۔ آبجیکٹ میں 4 پراپرٹیاں ہیں:

- `id` - صرف ایک سٹرنگ (لازمی)
- `state` - ایک فنکشن جو سٹور کی حالت کے طور پر آبجیکٹ لوٹائے (لازمی)
- `getters` - Vue کے computed یا Vuex کے getters جیسے میتھڈ والا آبجیکٹ، تفصیل نیچے ہے (اختیاری)
- `actions` - ایسے میتھڈ والا آبجیکٹ جو ضمنی اثرات پیدا کر سکتے اور حالت بدل سکتے ہیں، تفصیل نیچے ہے (اختیاری)

### Getters

جب آپ سٹور کو یوں ڈیفائن کریں:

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

تو اسے یوں استعمال کرنا چاہیے:

```typescript
store.getSomething
```

یوں نہیں:

```typescript
store.getSomething()  // error
```

اس کے علاوہ getters، `this` کے ذریعے حالت اور دوسرے getters تک پہنچ سکتے ہیں، لیکن حالت صرف پڑھی جا سکتی ہے۔

### Actions

جب آپ سٹور کو یوں ڈیفائن کریں:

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

استعمال کے لیے بس کال کرنا کافی ہے:

```typescript
const returnValue = store.doSideEffect()
```

Actions کوئی بھی قدر لوٹا سکتے ہیں یا کچھ نہیں، اور مختلف ٹائپ کے جتنے چاہیں پیرامیٹر لے سکتے ہیں۔ پیرامیٹروں کے ٹائپ اور ریٹرن ٹائپ ضائع نہیں ہونے چاہییں، یعنی کال کی جگہ پر ٹائپ کی جانچ موجود ہونی چاہیے۔

حالت تک `this` کے ذریعے پہنچا اور اسے بدلا جا سکتا ہے۔ Getters تک بھی `this` سے پہنچا جا سکتا ہے، لیکن وہ صرف پڑھے جا سکتے ہیں۔
