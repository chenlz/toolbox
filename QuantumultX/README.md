# Quantumult X 分流规则

来源为 [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat/tree/meta/geo)。本目录按 [GPL-3.0](LICENSE) 提供，保留各列表的完整内容，仅转换格式。

[转换脚本](../convert.mjs) 每天北京时间 04:23 计划运行，也可从 Actions 手动触发。每次使用同一个上游提交，格式异常或条目大幅减少时保留上次版本。

在 filter_remote 中使用原始文件链接，设置 opt-parser=false，通过 force-policy 指定本机策略。手机端可按以下顺序加载，局域网与自定义规则优先。

1. category-games@cn.list、category-companies@cn.list、category-entertainment@cn.list 直连
2. category-ai-!cn.list、Google.list、GitHub.list 依次使用对应策略
3. Telegram.list 和 TelegramIP.list 使用 Telegram 策略
4. Apple.list 和 CN.list 直连
5. Global.list 使用默认代理，之后由客户端处理中国 IP 直连与最终兜底

Microsoft.list、SteamCN.list 和 Steam.list 继续生成，供需要独立分流的配置选用。

开启分流匹配优化时，不同规则类型的优先级可能影响结果。可通过客户端请求日志确认命中策略。
