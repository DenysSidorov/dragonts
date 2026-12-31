المطلوب تنفيذ محلل على مستوى الأنواع يحوّل سلسلة معاملات URL إلى اتحاد.

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
