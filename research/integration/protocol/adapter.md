The Angular app and its UI Foundation models own the state. Connect optional
engines via a narrow, private adapter per file. Example shape:

```ts
interface ViewAdapter<T> {
  render(snapshot: T): void
  destroy(): void
}
```

On initialization failure keep a native or standard view. On detach or
destruction release engine resources and ignore late events. Never allow an
engine callback to save, grant permission or change the canonical timeline.
