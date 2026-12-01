import { navbar } from "vuepress-theme-hope";

/** 笔记工具导航栏 */
let NoteTools = {
  text: "笔记工具",
  children: [
    {
      text: "VuePress",
      link: "/NoteTools/VuePress.md",
    },
    {
      text: "Markdown",
      link: "/NoteTools/Markdown.md",
    },
    {
      text: "Mermaid",
      link: "/NoteTools/Mermaid.md",
    },
    {
      text: "LaTeX",
      link: "/NoteTools/LaTex/",
    },
    {
      text: "PlantUML",
      link: "/NoteTools/PlantUML.md",
    },
    {
      text: "VitePress",
      link: "/NoteTools/VitePress.md",
    },
  ],
};

/** 通识 */
let general = {
  text: "通识",
  children: [
    {
      text: "通识",
      link: "/通识/通识.md",
    },
    {
      text: "Linux",
      link: "/通识/Linux/",
    },
    {
      text: "Windows",
      link: "/通识/Windows/Windows.md",
    },
    {
      text: "macOS",
      link: "/通识/macOS/macOS.md",
    },
    {
      text: "Docker",
      link: "/通识/Docker/Docker.md",
    },
    {
      text: "ClashVergeRev",
      link: "/通识/ClashVergeRev.md",
    },
    {
      text: "VSCode",
      link: "/通识/VSCode.md",
    },
    {
      text: "换源",
      link: "/通识/换源.md",
    },
    {
      text: "外设",
      link: "/通识/外设.md",
    },
    {
      text: "正则",
      link: "/通识/正则表达式.md",
    },
    {
      text: "RSS",
      link: "/通识/RSS.md",
    },
    {
      text: "渐构",
      link: "/通识/渐构-断墨寻径.md",
    },
  ],
};

/** 日常 */
let daily = {
  text: "日常",
  children: [
    {
      text: "日常",
      link: "/DailyLife/DailyLife.md",
    },
    {
      text: "食谱",
      link: "/DailyLife/食谱/",
    },
  ],
};

/** 网络安全 */
let security = {
  text: "网络安全",
  children: [
    {
      text: "网络安全",
      link: "/网络安全/",
    },
    {
      text: "钓鱼",
      link: "/网络安全/钓鱼/index.md",
    },
    {
      text: "Tools",
      link: "/网络安全/Tools/kali.md",
    },
    {
      text: "Web安全",
      link: "/网络安全/Web安全/",
    },
    {
      text: "端点安全",
      link: "/网络安全/端点安全/",
    },
    {
      text: "内网渗透",
      link: "/网络安全/内网渗透/",
    },
    {
      text: "漏洞挖掘",
      link: "/网络安全/漏洞挖掘/",
    },
    {
      text: "编码",
      link: "/网络安全/编码.md",
    },
    {
      text: "抓包发包",
      link: "/网络安全/抓包发包.md",
    },
    {
      text: "ATTCK",
      link: "/网络安全/ATTCK/",
    },
    {
      text: "信息收集",
      link: "/网络安全/信息收集/端口扫描/nmap.md",
    },
    {
      text: "加密算法",
      link: "/网络安全/加密算法/",
    },
    {
      text: "逆向工程",
      link: "/网络安全/逆向/逆向.md",
    }
  ],
};

/** 编程语言 */
let language = {
  text: "Language",
  children: [
    {
      text: "Python",
      link: "/Language/Python/QuickStart.md",
    },
    {
      text: "C++",
      link: "/Language/CPlusPlus/CPP.md",
    },
    {
      text: "Go",
      link: "/Language/Go/",
    },
    {
      text: "JavaScript",
      link: "/Language/JavaScript/JavaScript.md",
    },
    {
      text: "TypeScript",
      link: "/Language/TypeScript/TypeScript.md",
    },
    {
      text: "Java",
      link: "/Language/Java/Java.md",
    },
    {
      text: "PHP",
      link: "/Language/PHP/PHP学习.md",
    },
    {
      text: "Shell",
      link: "/Language/Shell/Shell/",
    },
  ],
};

/** 后端 */
let backend = {
  text: "后端",
  children: [
    {
      text: "后端",
      link: "/后端/",
    },
    {
      text: "FastAPI",
      link: "/后端/FastAPI/",
    },
    {
      text: "Flask",
      link: "/后端/Flask/Flask.md",
    },
    {
      text: "数据库",
      link: "/后端/数据库/数据库.md",
    },
  ],
};

/** 前端 */
let frontend = {
  text: "前端",
  children: [
    {
      text: "通识",
      link: "/前端/通识.md",
    },
    {
      text: "HTML",
      link: "/前端/HTML.md",
    },
    {
      text: "HTTP",
      link: "/前端/HTTP/资源和URI.md",
    },
    {
      text: "Vue",
      link: "/前端/VUE/Vue3/简介.md",
    },
    {
      text: "CSS",
      link: "/前端/CSS.md",
    },
    {
      text: "Nodejs",
      link: "/前端/Nodejs.md",
    },
    {
      text: "Nginx",
      link: "/前端/Nginx.md",
    },
  ],
};

/** Git相关 */
let community = {
  text: "GIt",
  children: [
    {
      text: "Git",
      link: "/Git/",
    },
    {
      text: "Github",
      link: "/Git/Github.md",
    },
    // {
    //   text: "Gitee",
    //   link: "/Git/Gitee.md",
    // },
    {
      text: "Gitlab",
      link: "/Git/Gitlab.md",
    },
  ],
};

/** 娱乐 */
let entertainment = {
  text: "娱乐",
  children: [
    {
      text: "Bot",
      link: "/娱乐/Bot/",
    },
    {
      text: "sovits",
      link: "/娱乐/sovits/sovits_32k.md",
    },
  ],
};

/** 计算机科学 */
let CS = {
  text: "CS",
  children: [
    {
      text: "CS",
      link: "/CS/统括.md",
    },
    {
      text: "TODOLIST",
      link: "/CS/TODOLIST.md",
    },
  ],
};

/** AI */
let AI = {
  text: "人工智能",
  children: [
    {
      text: "AI",
      link: "/AI/AI.md",
    },
    {
      text: "概念与基础",
      link: "/AI/概念与基础/大模型.md",
    },
    {
      text: "工具与实践",
      link: "/AI/工具与实践/工具与实践.md",
    },
    {
      text: "提示与交互方法",
      link: "/AI/提示与交互方法/全局提示词.md",
    }
  ],
};

export const Navbar = navbar([
  NoteTools, // 笔记工具
  general, // 通识
  daily, // 日常
  security, // 网络安全
  language, // 编程语言
  backend, // 后端
  frontend, // 前端
  community, // 社区相关
  entertainment, // 娱乐
  // bot, // Bot
  // CS, // 计算机科学
  AI, // 学习路线
  { text: "技术栈", link: "/about/stack.md" },
]);
