type MyAwaited<T extends PromiseLike<any>> = T extends PromiseLike<infer Value>
  ? Value extends PromiseLike<any> ? MyAwaited<Value> : Value
  : never
