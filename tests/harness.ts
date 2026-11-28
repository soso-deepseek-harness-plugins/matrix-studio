import { Context, Service } from '@deepseek-ai/cordis'

/** In-memory stand-in for the host `sessions` service. Ids look like `session-1`. */
export class MemorySessions extends Service {
  readonly created: { id: string }[] = []
  private readonly live = new Map<string, { id: string }>()

  constructor(ctx: Context) {
    super(ctx, 'sessions')
  }

  create(): { id: string } {
    const session = { id: `session-${this.created.length + 1}` }
    this.created.push(session)
    this.live.set(session.id, session)
    return session
  }

  get(id: string): { id: string } | undefined {
    return this.live.get(id)
  }
}

/** In-memory tool registry. Registering 提出块编辑 stores the parser, it does not call a model. */
export class PatchTools extends Service {
  readonly handlers = new Map<string, (input: unknown) => unknown>()

  constructor(ctx: Context) {
    super(ctx, 'tools')
  }

  register(name: string, run: (input: unknown) => unknown): void {
    this.handlers.set(name, run)
  }
}
