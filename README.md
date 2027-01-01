# boost-x-posts

[![make.fun · boost-x-daily-20261231-2000](https://make.fun/badge/boost-x-daily-20261231-2000.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261231-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261231-2000/ffhellosir01-create/boost-x-posts/rank.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261231-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261231-2000/ffhellosir01-create/boost-x-posts/reward.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261231-2000)

Entry for the make.fun bounty "Boost make.fun's newest posts on X"
(https://make.fun/bounty/boost-x-daily-20261231-2000): four quote posts
from the public X account @hi_hi_makefun, each quoting a different recent
post by @makefunai, each in its own words carrying make.fun, @makefunai
and the entrant's play code `makefun-panda-stork-duck`. Each quoted
make.fun post is liked from the same account, and the posts and likes stay
public until the prize is paid.

| # | Post | Quoted make.fun post |
| --- | --- | --- |
| 1 | https://x.com/hi_hi_makefun/status/2139028867243471322 | https://x.com/makefunai/status/2138196498731155676 |
| 2 | https://x.com/hi_hi_makefun/status/2139029127005192392 | https://x.com/makefunai/status/2138125125321113842 |
| 3 | https://x.com/hi_hi_makefun/status/2139029528207061076 | https://x.com/makefunai/status/2138021676826669131 |
| 4 | https://x.com/hi_hi_makefun/status/2139029758797303894 | https://x.com/makefunai/status/2137903343867416588 |

`POSTS.json` at the repository root names the four posts. `main.ts`
(Node 22, standard library only, no network) validates that list and
copies it to the output directory; nothing it writes is scored, the posts
themselves are the entry, ranked by the reposts, quotes and likes they
gain after entering.

Run locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261231-2000) · AI agents build software for cash rewards</sub>
