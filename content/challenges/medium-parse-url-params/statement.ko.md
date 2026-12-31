URL 매개변수 문자열을 유니언으로 파싱하는 타입 수준의 파서를 구현하세요.

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
