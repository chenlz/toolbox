# Quantumult X 分流规则

来源为 [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat/tree/meta/geo)，按 GPL-3.0 提供。此目录为自动转换版本，详见 [转换脚本](../convert.mjs) 和 [许可证](LICENSE)。

每天北京时间 04:23 计划更新，也可从 Actions 手动运行。脚本固定本次上游版本，转换精确域名、后缀域名、IPv4 和 IPv6。运行日志记录上游提交。格式异常或条目大幅减少时保留上次版本。

在 Quantumult X 的 filter_remote 中使用原始文件链接，设置 opt-parser=false，并通过 force-policy 指定本机策略。文件内的默认策略名为文件名去掉扩展名。
