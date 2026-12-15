# Quantumult X 分流规则

来源为 [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat/tree/meta/geo)，按 GPL-3.0 提供。此目录为自动转换版本，详见 [转换脚本](../convert.mjs) 和 [许可证](LICENSE)。

每天北京时间 04:23 计划更新，也可从 Actions 手动运行。脚本固定本次上游版本，转换精确域名、后缀域名、IPv4 和 IPv6。运行日志记录上游提交。格式异常或条目大幅减少时保留上次版本。

在 Quantumult X 的 filter_remote 中使用原始文件链接，设置 opt-parser=false，并通过 force-policy 指定本机策略。文件内的默认策略名为文件名去掉扩展名。

## 组合分流

原始转换文件保留完整内容。组合使用 GitHub、category-ai-!cn-route、Microsoft-route、SteamCN、Steam-route、Google-route、Apple-route、Telegram-route、TelegramIP、Global-route，按此顺序加载。带 -route 的文件删除了前面域名列表已收录的同类型同域名规则。父子域名保留，具体匹配仍取决于客户端。请用 force-policy 指定策略。

AI 来源为 MetaCubeX 的 category-ai-!cn，GitHub Copilot 优先归 GitHub。SteamCN 优先于 Steam。IP 列表独立处理。
