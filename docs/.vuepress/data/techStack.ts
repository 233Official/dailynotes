interface StackItem {
  name: string;
  usage: string;
  note?: `/${string}`;
}

interface StackGroup {
  id: string;
  title: string;
  items: readonly StackItem[];
}

export const techStack: readonly StackGroup[] = [
  {
    id: "security",
    title: "网络安全",
    items: [
      {
        name: "Web 安全",
        usage: "研究 Web 漏洞的利用原理、自动化验证与防护设备绕过手法，以及对应的防御思路。",
        note: "/tag/web安全/",
      },
      {
        name: "内网渗透",
        usage: "涵盖内网信息收集、代理转发、隧道搭建、横向移动与权限维持等后渗透技术。",
        note: "/tag/内网渗透/",
      },
      {
        name: "钓鱼攻防",
        usage: "研究钓鱼邮件投递、文档与脚本类恶意载体构造及常见伪装手法。",
        note: "/tag/钓鱼攻防/",
      },
      {
        name: "权限提升与凭据安全",
        usage: "研究 Windows 权限模型、本地提权机制与凭据提取相关技术。",
        note: "/tag/权限提升/",
      },
      {
        name: "Java 内存马",
        usage: "研究 Java Web 容器与 Agent 内存马的注入原理、实现方式及排查手段。",
        note: "/tag/内存马/",
      },
      {
        name: "端点安全与 ATT&CK",
        usage: "基于 ATT&CK 梳理终端攻击手法、进程注入与持久化机制，分析对应的检测逻辑。",
        note: "/tag/端点安全/",
      },
      {
        name: "Atomic Red Team",
        usage: "利用原子化攻击模拟评估终端检测能力，结合脚本实现自动化执行与日志分析。",
        note: "/tag/atomicredteam/",
      },
      {
        name: "日志分析与溯源",
        usage: "通过系统与安全日志排查异常行为，还原攻击路径与事件时间线。",
        note: "/tag/日志分析/",
      },
      {
        name: "恶意样本与免杀",
        usage: "结合沙箱动态分析恶意样本行为，研究常见查杀机制与免杀对抗思路。",
        note: "/tag/恶意样本/",
      },
      {
        name: "YARA",
        usage: "学习编写基于特征与条件的匹配规则，用于恶意样本分类和识别。",
        note: "/tag/yara/",
      },
      {
        name: "威胁情报",
        usage: "利用 OTX 等公开情报源采集和整理 IOC，编写脚本处理威胁情报数据。",
        note: "/tag/威胁情报/",
      },
      {
        name: "代码审计",
        usage: "学习使用 CodeQL 进行静态代码与数据流分析，辅助定位潜在漏洞。",
        note: "/tag/代码审计/",
      },
      {
        name: "模糊测试",
        usage: "学习使用 AFL++ 对开源组件进行插桩模糊测试，分析覆盖率反馈与崩溃样本。",
        note: "/tag/模糊测试/",
      },
      {
        name: "AI 安全",
        usage: "关注大模型安全方向，跟踪提示词越狱、组件漏洞与模型加载安全等议题。",
        note: "/tag/ai安全/",
      },
    ],
  },
  {
    id: "languages",
    title: "编程语言",
    items: [
      {
        name: "Python",
        usage: "编写安全研究脚本、情报采集工具与自动化工作流，也用 Jupyter 做小型实验。",
        note: "/Language/Python/QuickStart.html",
      },
      {
        name: "Java",
        usage: "用于后端服务与安全工具接口开发，处理任务调度与结果管理。",
        note: "/Language/Java/Java.html",
      },
      {
        name: "Go",
        usage: "用于语言学习和编程练习，借助 goroutine 与 channel 理解并发模型。",
        note: "/Language/Go/Go语言圣经/CH8-Goroutines和Channels.html",
      },
      {
        name: "PowerShell",
        usage: "编写 Windows 自动化与安全研究脚本，处理命令调用、文件和日志。",
        note: "/Language/Shell/Powershell/",
      },
      {
        name: "JavaScript",
        usage: "学习浏览器 API 和异步请求，练习页面交互与接口调用。",
        note: "/Language/JavaScript/JavaScript.html",
      },
      {
        name: "TypeScript",
        usage: "为本站配置和组件数据定义类型，并记录接口、类型收窄等语言特性。",
        note: "/Language/TypeScript/TypeScript.html",
      },
    ],
  },
  {
    id: "frontend",
    title: "前端与应用开发",
    items: [
      {
        name: "Vue",
        usage: "编写本站组件，也用 Vue 3 练习组件通信、插槽和可复用的界面逻辑。",
        note: "/前端/VUE/Vue3/组件系统.html",
      },
      {
        name: "Vite",
        usage: "用于本站的本地开发和构建，也记录路径别名、环境变量和静态站点配置。",
        note: "/前端/VUE/Vue3/Vite.html",
      },
      {
        name: "Vue Router",
        usage: "学习在 Vue 应用中配置嵌套路由、处理路由参数和使用导航守卫。",
        note: "/前端/VUE/Vue3/Router.html",
      },
      {
        name: "Pinia",
        usage: "学习在 Vue 应用中组织共享状态，用 getter 派生数据、用 action 管理更新。",
        note: "/前端/VUE/Vue3/Pinia.html",
      },
      {
        name: "Element Plus",
        usage: "练习在 Vue 3 项目中引入表单和返回顶部等界面组件，记录配置问题。",
        note: "/前端/VUE/Vue3/ElementPlus.html",
      },
    ],
  },
  {
    id: "backend",
    title: "后端与数据库",
    items: [
      {
        name: "FastAPI",
        usage: "练习编写 Python HTTP API，配置路由、请求与响应模型。",
        note: "/后端/FastAPI/",
      },
      {
        name: "Flask",
        usage: "跟随练习搭建小型 Python Web 应用，理解路由与模板渲染。",
        note: "/后端/Flask/Flask.html",
      },
      {
        name: "MariaDB",
        usage: "用于后端服务的关系型数据存储，并记录常见安装与连接配置。",
        note: "/后端/数据库/MySQL.html",
      },
      {
        name: "Redis",
        usage: "用于后端服务的缓存与临时状态存储，并记录常用命令和访问配置。",
        note: "/后端/数据库/Redis.html",
      },
      {
        name: "PostgreSQL",
        usage: "通过笔记学习安装、远程连接与基础数据库同步配置。",
        note: "/后端/数据库/PostgreSQL.html",
      },
      {
        name: "SQLite",
        usage: "学习用生成列查询 JSON 数据，并记录本地数据库的备份方法。",
        note: "/后端/数据库/SQLite.html",
      },
      {
        name: "消息队列（MQ）",
        usage: "用于服务间异步解耦与任务消息传递。",
      },
      {
        name: "HBase",
        usage: "按时间范围批量查询并导出安全数据。",
      },
      {
        name: "Doris",
        usage: "对接入的安全数据进行聚合查询与分析。",
      },
      {
        name: "Elasticsearch",
        usage: "用于检索和导出索引中的安全数据，支撑后续分析。",
      },
    ],
  },
  {
    id: "deployment",
    title: "部署与工程工具",
    items: [
      {
        name: "Linux",
        usage: "在 Linux 上搭建工具和服务环境，处理软件安装、网络配置与排障。",
        note: "/通识/Linux/",
      },
      {
        name: "Docker",
        usage: "将服务和依赖打包成镜像，复用测试与部署环境。",
        note: "/通识/Docker/Docker.html",
      },
      {
        name: "Kubernetes",
        usage: "在离线测试环境部署容器服务，并记录从镜像到集群的交付练习。",
      },
      {
        name: "Git",
        usage: "追踪本站内容、代码和配置的变更，管理分支并处理合并。",
        note: "/Git/",
      },
      {
        name: "Prefect",
        usage: "用 Python 定义和编排数据处理流程，把各处理步骤整理为任务。",
        note: "/Language/Python/Prefect.html",
      },
      {
        name: "DolphinScheduler",
        usage: "为批量数据任务安排调度，管理任务间的依赖关系。",
      },
      {
        name: "Nginx",
        usage: "为服务配置反向代理，并记录安装、配置与排障方法。",
        note: "/前端/Nginx.html",
      },
      {
        name: "Harbor",
        usage: "托管容器镜像，并记录仓库之间的镜像迁移方法。",
        note: "/通识/Docker/Harbor.html",
      },
    ],
  },
  {
    id: "writing",
    title: "文档与写作",
    items: [
      {
        name: "VuePress",
        usage: "构建和发布本站，维护文档导航、主题配置与页面组件。",
        note: "/NoteTools/VuePress.html",
      },
      {
        name: "Markdown",
        usage: "撰写本站笔记，用标题、链接、表格和代码块组织内容。",
        note: "/NoteTools/Markdown.html",
      },
      {
        name: "Mermaid",
        usage: "在 Markdown 笔记中用文本绘制流程图、时序图等图表。",
        note: "/NoteTools/Mermaid.html",
      },
      {
        name: "LaTeX",
        usage: "在本站通过 KaTeX 渲染数学公式，并记录本地 LaTeX 环境和编译问题。",
        note: "/NoteTools/LaTex/",
      },
      {
        name: "PlantUML",
        usage: "学习用文本描述工作分解结构等图表，便于随笔记一同维护。",
        note: "/NoteTools/PlantUML.html",
      },
    ],
  },
];
