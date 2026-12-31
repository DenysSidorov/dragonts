type AppendArgument<Fn extends (...args: any[]) => unknown, A> = Fn extends (...args: infer Args) => infer Result
  ? (...args: [...Args, A]) => Result
  : never
