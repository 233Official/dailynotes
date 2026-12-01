---
category:
  - 网络安全
  - 钓鱼
tags:
  - 网络安全
  - 钓鱼攻防
  - 钓鱼
  - 钓鱼附件
  - PDF
excerpt: PDF 钓鱼技术汇总，涵盖嵌入 JavaScript、阅读器漏洞、RLO 伪装、PDF 跳转 Word 宏等各类利用方式。
---

# PDF钓鱼

> [Check Point 警告 PDF 恶意软件激增 - CyberTalk --- Check Point warns of PDF malware surge - CyberTalk](https://www.cybertalk.org/2024/06/03/check-point-warns-of-pdf-malware-surge/)

报告 [Check Point 警告 PDF 恶意软件激增 - CyberTalk --- Check Point warns of PDF malware surge - CyberTalk](https://www.cybertalk.org/2024/06/03/check-point-warns-of-pdf-malware-surge/) 中提到的基于 PDF 的钓鱼激增, 并非本节中子技术里提到的嵌入 JavaScript 和PDF预览器漏洞, 而是指在 PDF 中嵌入钓鱼链接, 二维码之类的

> As Check Point security engineer Rudi van Rooyen explains it, PDF-based attacks exploit vulnerabilities in traditional, signature-based security scanners. Cyber criminals embed hidden content in PDFs and the content effectively bypasses security checks.
>
> 基于 PDF 的攻击利用了传统的、基于签名的安全扫描仪中的漏洞。网络犯罪分子在 PDF 中嵌入隐藏内容，这些内容有效地绕过了安全检查。

---

## PDF 嵌入恶意程序

- [请注意，PDF正在传播恶意软件 - FreeBuf网络安全行业门户](https://www.freebuf.com/news/333958.html)

- 内嵌JavaScript
  - [深入浅出攻防恶意PDF文档实战 - TechTarget安全](https://searchsecurity.techtarget.com.cn/11-18726/)

- RLO + 形近字
  - [【翻译】在普通 PDF 或 EXE 中嵌入恶意可执行文件 - 先知社区 (aliyun.com)](https://xz.aliyun.com/t/14398?time__1311=mqmx9Q0QW4nmD%2FD0Dx2DUEt8DCYmIh3qqx&alichlgref=https%3A%2F%2Fwww.google.com%2F)

- PDF阅读器漏洞利用
  - [技术详解 | 黑客如何通过PDF文件分发恶意软件 - FreeBuf网络安全行业门户](https://www.freebuf.com/articles/network/394052.html)
  - [深入浅出攻防恶意PDF文档实战 - TechTarget安全](https://searchsecurity.techtarget.com.cn/11-18726/)

- PDF 跳转 word +宏
  - [请注意，PDF正在传播恶意软件 - FreeBuf网络安全行业门户](https://www.freebuf.com/news/333958.html)

- 没看出来
  - 五十度灰
    - [利用“五十度灰”将恶意代码隐藏在PDF文档中 - 安全牛 (aqniu.com)](https://www.aqniu.com/threat-alert/6777.html)
