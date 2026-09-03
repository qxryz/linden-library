# 用法

数据是一个 JSON 文件，里面有 `books`、`members`、`loans` 三张表，格式照 `data/sample.json`。日期一律写成 `YYYY-MM-DD`。不写 `--on` 时按今天算。

| 命令 | 做什么 |
| --- | --- |
| `node cli.mjs add <库> --title 书名 [--author 作者] [--tags 标签;标签]` | 加一本书 |
| `node cli.mjs lend <库> <书 id> <读者 id> [--on 日期]` | 借出 |
| `node cli.mjs return <库> <借阅 id> [--on 日期]` | 还书，晚了会算罚款 |
| `node cli.mjs renew <库> <借阅 id>` | 续借一次 |
| `node cli.mjs search <库> <关键词>` | 找书 |
| `node cli.mjs overdue <库> [--on 日期]` | 逾期名单（过了应还日期还没还的） |
| `node cli.mjs report <库> [--on 日期]` | 月底报表 |
| `node cli.mjs import <库> <书单.csv>` | 从 CSV 导入书单（id 已有的跳过） |
| `node cli.mjs export <库>` | 把书单导出成 CSV |

CSV 的列是 `id,title,author,tags`，标签之间用分号。
