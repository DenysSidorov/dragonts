آپ کو ٹائپ کی سطح پر ایک پارسر بنانا ہے جو URL کے پیرامیٹروں کی سٹرنگ کو یونین میں بدلے۔

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
