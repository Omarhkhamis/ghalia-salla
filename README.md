# ghalia-salla

قالب سلة (Twilight React) لمتجر غاليا للقهوة السعودية، مبني على Raed.

```bash
pnpm install
salla theme dev --editor   # أو: pnpm dev ثم http://localhost:5173/ar
pnpm build && pnpm typecheck && pnpm check:manifest
NODE_OPTIONS=--no-experimental-webstorage pnpm test   # العلم مطلوب مع Node 25+
```

- [GHALIA.md](GHALIA.md): ترتيب البلوكات، والإعدادات، وما تغيّر عن التصميم الثابت.
- [FORKS.md](FORKS.md): مكوّنات المحرك المنسوخة. راجعه عند تحديث المحرك.
