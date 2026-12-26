# Deep modules

Copy or delete `example/` to get started. Run `bun run lint:boundaries` to check imports.

```text
src/packages/<name>/
├── index.ts               # public entry point
├── client.ts              # optional second entry point
├── lib/impl.ts            # private implementation
└── tests/example.test.ts  # imports from ../index
```

1. **Use the public interface.** Import only through a package's entry points (its root files). Every subfolder is private. Avoid barrel files that re-export a whole subtree. Prefer several small entry points.
2. **Keep implementation local.** Files in a package can import its own implementation at any depth. Keep packages directly under `src/packages/` and reserve `tests/` for tests and fixtures.
3. **Test through entry points.** Tests can use any package's entry points and their own fixtures under `tests/`. Even a package's own tests must use its public interface.
4. **Avoid cycles.** Keep runtime dependencies acyclic, both within and across packages.
