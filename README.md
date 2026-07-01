# 椴树图书角

我们小区楼下有个社区图书角，二百来本书，靠几个志愿者轮流看着。这是借还用的小工具：纯 Node.js（>= 22），没有任何第三方依赖，测试用 `node:test`。

## 能做什么

- 借书、还书、续借（命令行）
- 逾期名单和罚款
- 按书名、作者、标签找书
- 书单的 CSV 导入导出
- 月底报表：谁借着几本、谁逾期、哪本书最受欢迎

## 规矩

借期两周，可以续借，逾期按天罚一点点钱，每本书罚款封顶 50 元。详细的规矩见 [POLICY.md](POLICY.md)。

## 用法

```sh
node cli.mjs overdue data/sample.json --on 2026-12-01
node cli.mjs report data/sample.json --on 2026-12-01
npm test
```

更多命令见 [docs/USAGE.md](docs/USAGE.md)。参与方式见 [CONTRIBUTING.md](CONTRIBUTING.md)，发版步骤见 [RELEASING.md](RELEASING.md)。
