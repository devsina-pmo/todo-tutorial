import { TodoList } from "@/components/todo-list"
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text"

export default function Page() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const title: any = "오늘의 할 일"

  return (
    <div className="flex min-h-svh justify-center p-6">
      <div className="flex w-full max-w-md min-w-0 flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            ✨{" "}
            <AnimatedGradientText colorFrom="#6366f1" colorTo="#ec4899">
              {title}
            </AnimatedGradientText>
          </h1>
          <p className="font-mono text-xs text-muted-foreground">
            (Press <kbd>d</kbd> to toggle dark mode)
          </p>
        </div>
        <TodoList />
      </div>
    </div>
  )
}
