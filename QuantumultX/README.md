# Quantumult X 分流规则

来源为 [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat/tree/meta/geo)。本目录按 [GPL-3.0](LICENSE) 提供，保留各列表的完整内容，仅转换格式。

[转换脚本](../convert.mjs) 每天北京时间 04:23 计划运行，也可从 Actions 手动触发。每次使用同一个上游提交，格式异常或条目大幅减少时保留上次版本。

在 filter_remote 中使用原始文件链接，设置 opt-parser=false，通过 force-policy 指定本机策略。建议依次加载以下列表，通用规则放在专项规则之后。

1. GitHub.list
2. category-ai-!cn.list
3. Microsoft.list
4. Google.list
5. Telegram.list
6. TelegramIP.list
7. Apple.list
8. SteamCN.list
9. Steam.list
10. Global.list

开启分流匹配优化时，不同规则类型的优先级可能影响结果。可通过客户端请求日志确认命中策略。
