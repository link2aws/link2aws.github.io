# Notes for coding agents

Run everything except Git in the dev container, not on the host:

```sh
devcontainer up --workspace-folder .
devcontainer exec --workspace-folder . npm test
```

- Before committing: `npm run format`, then `npm test`.
- `link2aws.js` must keep working from a plain `<script>` tag: no dependencies, no build step.
- Keep the Node version the same in the dev container and all CI workflows.
- Put pure reformatting in its own commit, listed in `.git-blame-ignore-revs`.
