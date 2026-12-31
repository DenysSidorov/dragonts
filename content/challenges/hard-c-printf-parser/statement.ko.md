C 언어에는 `printf` 함수가 있습니다. 이 함수를 쓰면 형식을 지정해 출력할 수 있습니다. 예를 들면 다음과 같습니다:

```c
printf("The result is %d.", 42);
```

이 문제에서는 입력 문자열을 파싱해 `%d`, `%f` 같은 형식 자리표시자를 추출해야 합니다. 예를 들어 입력 문자열이 `"The result is %d."`이면 파싱 결과는 튜플 `['dec']`입니다.

대응 관계는 다음과 같습니다:

```typescript
type ControlsMap = {
  c: 'char',
  s: 'string',
  d: 'dec',
  o: 'oct',
  h: 'hex',
  f: 'float',
  p: 'pointer',
}
```
