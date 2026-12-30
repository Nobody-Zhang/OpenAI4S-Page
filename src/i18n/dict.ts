/** Site copy — English + 简体中文. Keys used via data-i18n or dual-lang spans. */

export type Lang = 'en' | 'zh';

export const LANG_STORAGE_KEY = 'o4s-lang';

export const nav = {
  en: {
    paradigm: 'Paradigm',
    demos: 'Demos',
    skills: 'Skills',
    architecture: 'Architecture',
    pricing: 'Pricing',
    quickstart: 'Quickstart',
    std: 'Std',
    docs: 'Docs',
    github: 'GitHub',
  },
  zh: {
    paradigm: '范式',
    demos: '演示',
    skills: '技能',
    architecture: '架构',
    pricing: '定价',
    quickstart: '快速开始',
    std: '标准库',
    docs: '文档',
    github: 'GitHub',
  },
} as const;

export const ui = {
  en: {
    // announcement
    ann_label: 'v1.0.5',
    ann_body: 'Security release: if several people share your server, upgrade it now',
    ann_cta: 'Release notes »',

    // hero
    hero_sys: 'SYS',
    hero_sys_v: 'ONLINE',
    hero_kernel: 'KERNEL',
    hero_kernel_v: 'PERSISTENT',
    hero_ark: 'ARK',
    hero_ark_v: '¥9.9/MO',
    hero_tagline: 'Open AI for Scientist',
    hero_type: 'json tools orchestrate · kernels do the science',
    hero_h1_a: 'JSON tools orchestrate.',
    hero_h1_b: 'Python/R kernels do the science.',
    hero_lead:
      'An open-source scientific research agent. Provider-native JSON tool calls handle orchestration, permissions and approvals; computation runs as Python or R cells in persistent kernels, and a running Python cell can call the in-kernel host API. It can run on Doubao via Volcengine Ark’s ¥9.9/month plan (≈ US$1.4).',
    hero_cta_star: 'Star on GitHub',
    hero_cta_clone: 'Install v1.0.5',
    hero_status: 'v1.0.5 · MIT · pure-stdlib core · Python ≥ 3.11',
    hero_chip_1: 'JSON control plane',
    hero_chip_2: 'persistent Python/R kernels',
    hero_chip_3: 'host RPC',

    // providers
    providers_kicker: 'host.llm',
    providers_title: 'Seven providers, one host.llm.',
    providers_sub:
      'ark serves Doubao, GLM, Kimi and DeepSeek models on one key; ollama runs cloud or local models. Pick one in Settings → Models.',

    // paradigm
    paradigm_badge: 'PARADIGM',
    paradigm_badge_v: 'HYBRID',
    paradigm_title_a: 'JSON orchestration,',
    paradigm_title_b: 'Code-as-Action science.',
    paradigm_lead:
      'OpenAI4S has two action planes, and each does the job it is good at. Provider-native JSON tool calls handle workflow, permissions, metadata, external services and human approval. Python and R cells handle computation, exploration, analysis and simulation in persistent kernels. A Python cell can call the in-kernel host API synchronously while it runs; R is a separate persistent analysis channel.',
    paradigm_old_title: 'JSON control plane',
    paradigm_new_title: 'Python/R science plane',
    paradigm_old_tag: 'tools',
    paradigm_new_tag: 'kernels',

    // highlights
    highlights_badge: 'SPEC',
    highlights_badge_v: 'v1.0.5',
    highlights_title_a: 'What ships',
    highlights_title_b: 'in 1.0.5.',
    highlights_sub: 'Nine parts of the current release, each described in the repository’s README and docs.',

    h1_t: 'Hybrid action engine',
    h1_d: 'Class-based native JSON tools orchestrate; persistent Python and R kernels execute the science. The namespace persists across cells, so a 100k-row DataFrame stays in the kernel and only its summary reaches the model’s context.',
    h2_t: 'Seven model providers',
    h2_d: 'ark (doubao · glm · kimi · deepseek), stepfun (Step Plan), official chatgpt · openai_responses · claude · gemini, and ollama (cloud or local), behind a single host.llm; switch from the UI.',
    h3_t: 'Scientific workbench',
    h3_d: 'Live streaming, versioned artifacts with provenance, an Action Timeline, and a Notebook that is read-only by default. Branch fork/activate/revert, 2D chemistry/genome/sequence/MSA/LaTeX renderers, 3D structures in 3Dmol, and Markdown or .ipynb export.',
    h4_t: '618 bundled Skills',
    h4_d: '57 curated recipes for GPU/model science, materials data, research workflows and platform operations, plus all 561 recipes of the pinned MIT-licensed GPTomics/bioSkills collection. The large collection is searched on demand.',
    h5_t: 'OpenMHS simulated lab',
    h5_d: 'A Lab tab for the OpenMHS market’s 799 devices: 315 hardware devices on fake backends and 484 simulations, with endpoint-enforced limits, e-stops and hash-chained receipts. Installing, start/stop and e-stop stay human actions.',
    h6_t: 'BYOC remote compute',
    h6_d: 'With a configured, reachable provider, dispatch GPU jobs via ssh:<alias> or the bundled NVIDIA NIM integration; general remote compute is still a prototype. host.fold calls a folding service you register and errors instead of inventing a structure when none is configured.',
    h7_t: 'Read-only session sharing',
    h7_d: 'Publish a session as a snapshot that anyone with the link can view and import, through a relay you run. The daemon never binds a public port; it dials out. Memories, permission state and keys never leave.',
    h8_t: 'Science database connectors',
    h8_d: 'Eighteen normalized public-database connectors, including UniProt, RCSB PDB, Ensembl, ChEMBL, PubChem, PubMed, ClinVar, ClinicalTrials.gov, arXiv, bioRxiv and OpenAlex. Each retrieved record carries where it came from and when, without the API key that fetched it.',
    h9_t: 'Agentic RL runtime',
    h9_d: 'An external trainer can drive OpenAI4S as its environment: the agent executes with its real tools and kernels, and each rollout is recorded as an append-only Science Trajectory with deterministic JSON/JSONL/ATIF exports. Rewards and costs are separate records, so re-scoring never rewrites execution history.',

    // demos
    demos_badge: 'TELEMETRY',
    demos_badge_v: '6 SESSIONS',
    demos_title_a: 'Watch it do',
    demos_title_b: 'real science.',
    demos_sub:
      'Six real sessions, recorded in July 2026 with the first web UI; v0.3.0 replaced that UI with the current workbench. Scroll to play · click to expand.',
    demo_1: 'Live API workflow — from UniProt / RCSB to a 3D structure & report',
    demo_2: 'Real-data analysis — human insulin INS (P01308): a reproducible report',
    demo_3: 'Visual artifact editing — “raise the confidence cutoff to 75” in one line',
    demo_4: 'Annotation-driven chart editing — lasso a region & recolor the legend',
    demo_5: 'Plan-mode research — artemisinin & paclitaxel solubility prediction',
    demo_6: 'Protein engineering — from sequence to ranked mutants & structural rationale',

    // architecture
    arch_badge: 'ARCHITECTURE',
    arch_badge_v: 'DUAL LOOP',
    arch_title_a: 'One action router,',
    arch_title_b: 'two loops.',

    // skills
    skills_badge: 'SKILLS',
    skills_badge_v: '618 BUNDLED',
    skills_title_a: 'Skills are',
    skills_title_b: 'recipes of code.',
    skills_sub:
      'Not JSON schemas: a Skill is a SKILL.md with an optional kernel.py. 618 are bundled, 57 curated plus the 561 pinned bioSkills recipes. A selection of the curated set is below.',
    skills_npx:
      'The same Skills work outside OpenAI4S. Install the 57 curated ones into Claude Code (~/.claude/skills):',
    skills_g1: 'Structure prediction',
    skills_g2: 'Sequence · omics · docking',
    skills_g3: 'Protein design',
    skills_g4: 'Chemistry · materials',
    skills_g5: 'Data & empirical analysis',
    skills_g6: 'Research workflow + platform',

    // stats
    stat_1: 'Bundled Skills',
    stat_2: 'OpenMHS market devices',
    stat_3: 'Model providers',
    stat_4: 'Public database connectors',
    stat_5: 'Per month to run',
    stat_6: 'Core dependencies',
    stat_7: 'Install channels',
    stat_8: 'License',

    // pricing
    pricing_badge: 'COST',
    pricing_badge_v: 'TWO PATHS',
    pricing_title_a: 'Two ways.',
    pricing_title_b: 'Both cheap.',
    pricing_sub: 'No frontier-model key required. Self-host free, or drive it for pocket change.',

    // quickstart
    qs_badge: 'BOOT',
    qs_badge_v: '3 COMMANDS',
    qs_title_a: 'Three commands',
    qs_title_b: 'from source.',
    qs_note:
      'No API key is needed to boot: set your model in the UI (Settings → Models). For the full Python + R kernels, install micromamba, mamba or conda and run ./setup.sh --with-kernel-envs. One-shot without the UI: uv run openai4s run "…" -v.',
    qs_channels: 'Or install a 1.0.5 package',
    qs_channels_note:
      'The DMG is ad-hoc signed, not notarized. PyPI and source installs need Python 3.11 or newer; the desktop packages and the container bring their own. Upgrading: stop the daemon and back up the whole data directory first. The first start of 1.0.5 moves the database to schema 54, and earlier versions refuse it; to go back, restore the backup.',
    qs_docs: 'Full documentation →',

    // faq
    faq_badge: 'FAQ',
    faq_badge_v: '8 Qs',
    faq_title_a: 'Questions,',
    faq_title_b: 'answered.',
    faq1_t: 'How do JSON tools and code cells split the work?',
    faq1_d:
      'Provider-native JSON tool calls run deterministic orchestration (permissions, metadata, external services, approvals) and are recorded in an append-only Action Ledger. Computation runs as one complete Python or R cell in a persistent kernel, where loops, branches and library calls happen inside the cell and big objects stay resident. In one step, structured calls take priority; otherwise exactly one cell may run.',
    faq2_t: 'Do I really not need a frontier key?',
    faq2_d:
      'No API key is needed to boot; set your model in the UI. The cheapest path is Doubao through the “Small” tier of Volcengine Ark’s Agent Plan at ¥9.9/month (≈ US$1.4); the default Ark model is doubao-seed-2.1-pro. You can also bring a chatgpt, claude, gemini, stepfun or ollama key, or run a local model through ollama.',
    faq3_t: 'Which models and providers?',
    faq3_d:
      'Seven providers behind one host.llm: ark (doubao · glm · kimi · deepseek), stepfun (Step Plan), official chatgpt · openai_responses · claude · gemini, and ollama (cloud or local). In first-run setup, “Fetch models from endpoint” lists the model ids your endpoint actually serves.',
    faq4_t: 'Do I need a GPU? What is BYOC / host.fold?',
    faq4_d:
      'No local GPU is required. With a configured provider you dispatch GPU jobs to your own machines via ssh:&lt;alias&gt;, or through the bundled NVIDIA NIM integration. host.fold calls a folding service you register over SSH and returns a validated PDB with per-residue pLDDT; with no service configured it errors instead of inventing a structure.',
    faq5_t: 'Is the core really dependency-free?',
    faq5_d:
      'Yes. The engine and web server are pure stdlib (http.server + a hand-rolled WebSocket, no framework), and the LLM client speaks OpenAI / Anthropic / Gemini over urllib. The optional science extra adds numpy, pandas, matplotlib, scikit-learn, statsmodels, seaborn and openpyxl. PyPI and source installs need Python 3.11 or newer.',
    faq6_t: 'Is it safe? License?',
    faq6_d:
      'Several layers: a pre-exec classifier screens every agent-authored cell, kernels run under an OS sandbox (Seatbelt on macOS, bubblewrap on Linux) that shows a degraded or fail-closed state, and approvals deny by default when nobody is attending. Since v1.0.3 a network approval reaches only the session that asked, and a Cell’s web requests go through a checked egress proxy, in ask mode by default; in team mode and under WSL a Cell has no network. v1.0.5 fixes two security problems, one of them on servers that several people share: see the <a href="https://github.com/PKU-YuanGroup/OpenAI4S/security/advisories" target="_blank" rel="noopener">advisories</a> and the <a href="/docs/security">Security doc</a>. MIT license.',
    faq7_t: 'Which platforms can I install on?',
    faq7_d:
      'macOS on Apple Silicon (an ad-hoc-signed DMG), Linux x86_64 (a standalone tarball), Windows x86_64 through WSL2 (a ZIP), PyPI (pip install openai4s, Python 3.11+), which also covers Intel Macs and arm64 Linux, and a linux/amd64 container image on GHCR, with Docker Compose and Kubernetes manifests. Native Windows is not supported: the program refuses to start a kernel there.',
    faq8_t: 'What is Auto Mode?',
    faq8_d:
      'Auto Mode is off by default (OPENAI4S_AUTO_MODE). Turned on, it is a bounded preset, not full access: an independent reviewer checks the result, a repair agent may fix it, and a Permission Guardian assesses actions, all under fixed budget ceilings. Each of those stages has its own opt-in flag, and the hard sandbox, egress, secret and cost policies stay above it.',

    // credibility + cta
    cred: 'Launched by the Peking University–YuanKong Intelligence AI Joint Research Laboratory. OpenAI4S independently reproduces, in open source, the Code-as-Action design, persistent kernel, host-RPC protocol and safety layers of Claude Science (related work: CodeAct, ReAct). The science Skills stand on ColabFold / AlphaFold, ESM, OpenFold, Boltz, Chai, ProteinMPNN, DiffDock, Evo2, Borzoi, scGPT, scVI-tools and open data (NCBI, UniProt, RCSB PDB, EBI, OpenAlex, Crossref).',
    cta_type: 'code is the action · the kernel is the environment',
    cta_title_a: 'Replicate Claude Science',
    cta_title_b: 'for under two dollars.',
    cta_arch: 'Read the architecture',
    cta_foot: 'openai4s.org · MIT · Open AI for Scientist',

    footer_product: 'Product',
    footer_docs: 'Docs',
    footer_project: 'Project',
    footer_community: 'Community',
    footer_note: 'code is the action · the kernel is the environment · MIT · openai4s.org',
  },

  zh: {
    ann_label: 'v1.0.5',
    ann_body: '安全版本：多人共用的服务器请立即升级',
    ann_cta: '发布说明 »',

    hero_sys: '系统',
    hero_sys_v: '在线',
    hero_kernel: '内核',
    hero_kernel_v: '持久化',
    hero_ark: '方舟',
    hero_ark_v: '¥9.9/月',
    hero_tagline: '给科学家的开放 AI',
    hero_type: 'JSON 工具编排 · 内核执行科学',
    hero_h1_a: 'JSON 工具负责编排，',
    hero_h1_b: 'Python/R 内核负责科学执行。',
    hero_lead:
      '开源的科研智能体。供应商原生 JSON 工具调用负责编排、权限与审批；计算以 Python 或 R 单元在持久内核中运行，Python 单元运行期间可以调用内核中的 host API。可用火山方舟 ¥9.9/月（≈ US$1.4）套餐上的豆包驱动。',
    hero_cta_star: '在 GitHub 点 Star',
    hero_cta_clone: '安装 v1.0.5',
    hero_status: 'v1.0.5 · MIT · 纯标准库核心 · Python ≥ 3.11',
    hero_chip_1: 'JSON 控制平面',
    hero_chip_2: '持久 Python/R 内核',
    hero_chip_3: 'host RPC',

    providers_kicker: 'host.llm',
    providers_title: '七个提供商，一个 host.llm。',
    providers_sub:
      'ark 用一个 Key 提供豆包、GLM、Kimi 与 DeepSeek 模型；ollama 可接云端或本地模型。在 设置 → 模型 中选择。',

    paradigm_badge: '范式',
    paradigm_badge_v: '混合',
    paradigm_title_a: 'JSON 编排，',
    paradigm_title_b: 'Code-as-Action 科学执行。',
    paradigm_lead:
      'OpenAI4S 保留两个动作平面，各自承担适合的职责。供应商原生 JSON 工具调用处理工作流、权限、元数据、外部服务与人工审批；Python/R 单元在持久内核中执行计算、探索、分析与仿真。Python 单元运行期间可以同步调用内核中的 host API；R 是独立的持久分析通道。',
    paradigm_old_title: 'JSON 控制平面',
    paradigm_new_title: 'Python/R 科学平面',
    paradigm_old_tag: '工具',
    paradigm_new_tag: '内核',

    highlights_badge: '规格',
    highlights_badge_v: 'v1.0.5',
    highlights_title_a: '1.0.5',
    highlights_title_b: '已交付的能力。',
    highlights_sub: '当前版本的九个组成部分，每一项都在仓库的 README 与文档中有说明。',

    h1_t: '混合动作引擎',
    h1_d: '基于类的原生 JSON 工具负责编排，持久 Python/R 内核执行科学任务。命名空间跨单元保留：10 万行的 DataFrame 留在内核里，进入模型上下文的只有它的摘要。',
    h2_t: '七个模型提供商',
    h2_d: 'ark（doubao · glm · kimi · deepseek）、stepfun（阶跃星辰 Step Plan）、官方 chatgpt · openai_responses · claude · gemini，以及 ollama（云端或本地），统一由 host.llm 封装；在 UI 中切换。',
    h3_t: '科研工作台',
    h3_d: '实时流式事件、带溯源的版本化 Artifact、Action Timeline，以及默认只读的 Notebook。支持分支 fork/激活/revert、2D 化学/基因组/序列/MSA/LaTeX 渲染器、3Dmol 三维结构查看，以及 Markdown 与 .ipynb 导出。',
    h4_t: '618 个内置 Skill',
    h4_d: '57 份精选维护的 GPU/模型科学、材料数据分析、科研工作流与平台操作配方，加上固定版本、MIT 许可的 GPTomics/bioSkills 全部 561 份配方。大型集合按需搜索。',
    h5_t: 'OpenMHS 模拟实验室',
    h5_d: '实验室标签页面向 OpenMHS 市场的 799 台设备：315 台硬件设备跑在 fake 后端上，484 个是仿真，受端点强制的限值、急停与哈希链回执约束。安装、启停与急停始终由人操作。',
    h6_t: 'BYOC 远程算力',
    h6_d: '在 provider 已配置且可达时，通过 ssh:<alias> 或内置 NVIDIA NIM 集成投送 GPU 作业；通用远程计算仍属原型。host.fold 调用你注册的折叠服务，未配置时直接报错，不会伪造结构。',
    h7_t: '只读会话共享',
    h7_d: '把一个会话发布成快照，拿到链接的人可以查看并导入，全程经由你自己运行的 relay。守护进程从不监听公网端口，只向外拨号；记忆、权限状态与 Key 一律不外流。',
    h8_t: '科学数据库连接器',
    h8_d: '十八个规范化的公共数据库连接器，包括 UniProt、RCSB PDB、Ensembl、ChEMBL、PubChem、PubMed、ClinVar、ClinicalTrials.gov、arXiv、bioRxiv 与 OpenAlex。检索到的每条记录都自带来源与时间，但不带取回它的 API Key。',
    h9_t: '智能体强化学习运行时',
    h9_d: '外部 Trainer 可以把 OpenAI4S 当作 RL 环境：Agent 用真实的工具与内核执行，每次 rollout 记录成只追加的 Science Trajectory，并导出确定性的 JSON/JSONL/ATIF。reward 与 cost 是独立记录，重新打分不会改写执行历史。',

    demos_badge: '遥测',
    demos_badge_v: '6 段会话',
    demos_title_a: '看它做',
    demos_title_b: '真正的科学。',
    demos_sub:
      '六段真实会话，录制于 2026 年 7 月，使用的是最初的 Web UI；v0.3.0 已用现在的工作台取代它。滚动播放 · 点击全屏。',
    demo_1: '实时 API 工作流——从 UniProt / RCSB 到三维结构与报告',
    demo_2: '真实数据分析——人胰岛素 INS（P01308）：可复现报告',
    demo_3: '可视化产物编辑——一行话「把置信度阈值调到 75」',
    demo_4: '标注驱动的图表编辑——套索区域并重着色图例',
    demo_5: '计划模式研究——青蒿素与紫杉醇溶解度预测',
    demo_6: '蛋白质工程——从序列到排序突变体与结构依据',

    arch_badge: '架构',
    arch_badge_v: '双环',
    arch_title_a: '一个动作路由，',
    arch_title_b: '两层循环。',

    skills_badge: '技能',
    skills_badge_v: '618 内置',
    skills_title_a: 'Skills 是',
    skills_title_b: '代码的配方。',
    skills_sub:
      '不是 JSON schema：一个 Skill 是一份 SKILL.md，可附带 kernel.py。共内置 618 个，即 57 个精选加上 561 个固定版本的 bioSkills 配方。下方列出部分精选 Skill。',
    skills_npx: '这些 Skill 在 OpenAI4S 之外也能用。把 57 个精选 Skill 装进 Claude Code（~/.claude/skills）：',
    skills_g1: '结构预测',
    skills_g2: '序列 · 组学 · 对接',
    skills_g3: '蛋白质设计',
    skills_g4: '化学 · 材料',
    skills_g5: '数据与实证分析',
    skills_g6: '科研工作流 + 平台',

    stat_1: '内置 Skills',
    stat_2: 'OpenMHS 市场设备',
    stat_3: '模型提供商',
    stat_4: '公共数据库连接器',
    stat_5: '每月运行成本',
    stat_6: '核心依赖',
    stat_7: '安装渠道',
    stat_8: '许可证',

    pricing_badge: '成本',
    pricing_badge_v: '两条路',
    pricing_title_a: '两种方式。',
    pricing_title_b: '都很便宜。',
    pricing_sub: '无需前沿模型密钥。自托管免费，或以零用钱成本驱动。',

    qs_badge: '启动',
    qs_badge_v: '三行命令',
    qs_title_a: '从源码运行，',
    qs_title_b: '三条命令。',
    qs_note:
      '启动无需 API Key：在 UI（设置 → 模型）中设置模型。需要完整的 Python + R 科学内核时，先装 micromamba、mamba 或 conda，再运行 ./setup.sh --with-kernel-envs。不启动 UI 跑单个任务：uv run openai4s run "…" -v。',
    qs_channels: '或安装 1.0.5 发布包',
    qs_channels_note:
      'DMG 为 ad-hoc 签名，未经公证。通过 PyPI 或源码安装需要 Python 3.11 或更新版本，桌面安装包与容器自带 Python。升级前先停止守护进程，并备份整个数据目录。1.0.5 首次启动会把数据库升到 schema 54，更早的版本不能再打开它；要退回旧版本，请恢复这份备份。',
    qs_docs: '完整文档 →',

    faq_badge: '问答',
    faq_badge_v: '8 题',
    faq_title_a: '问题，',
    faq_title_b: '有答。',
    faq1_t: 'JSON 工具与代码单元如何分工？',
    faq1_d:
      '供应商原生 JSON 工具调用负责确定性编排（权限、元数据、外部服务、审批），并记入追加式 Action Ledger。计算以一个完整的 Python 或 R 单元在持久内核中运行，循环、分支与库调用都在单元内完成，大对象常驻内存。同一步里结构化调用优先；否则只运行一个单元。',
    faq2_t: '真的不需要前沿模型密钥吗？',
    faq2_d:
      '启动无需 API Key，在 UI 中设置模型即可。最省钱的方式是火山方舟 Agent Plan 的「Small」套餐，¥9.9/月（≈ US$1.4），默认方舟模型为 doubao-seed-2.1-pro。也可以使用 chatgpt、claude、gemini、stepfun 或 ollama 的 Key，或通过 ollama 运行本地模型。',
    faq3_t: '支持哪些模型与提供商？',
    faq3_d:
      'host.llm 之后共七个提供商：ark（doubao · glm · kimi · deepseek）、stepfun（Step Plan）、官方 chatgpt · openai_responses · claude · gemini，以及 ollama（云端或本地）。首次设置中的「从端点获取模型」会列出你的接入点实际提供的模型 id。',
    faq4_t: '需要 GPU 吗？什么是 BYOC / host.fold？',
    faq4_d:
      '本地不需要 GPU。配置好 provider 后，可通过 ssh:&lt;alias&gt; 把 GPU 作业派发到你自己的机器，或使用内置的 NVIDIA NIM 集成。host.fold 通过 SSH 调用你注册的折叠服务，返回经过校验的 PDB 与逐残基 pLDDT；未配置服务时直接报错，不会伪造结构。',
    faq5_t: '核心真的零依赖吗？',
    faq5_d:
      '是。引擎与 Web 服务器为纯标准库（http.server + 手写 WebSocket，无框架）；LLM 客户端仅用 urllib 对接 OpenAI / Anthropic / Gemini。可选的 science extra 会安装 numpy、pandas、matplotlib、scikit-learn、statsmodels、seaborn 与 openpyxl。通过 PyPI 或源码安装需要 Python 3.11 或更新版本。',
    faq6_t: '安全吗？许可证？',
    faq6_d:
      '多层防护：执行前分类器筛查每个由智能体编写的单元；内核运行在操作系统沙箱中（macOS Seatbelt、Linux bubblewrap），降级或 fail-closed 状态会显式呈现；无人值守时审批默认拒绝。自 v1.0.3 起，联网批准只对提出请求的会话生效，单元的网络请求经过受检查的出口代理，默认模式为 ask；团队模式和 WSL 下的单元不能联网。v1.0.5 修复了两处安全问题，其中一处影响多人共用的服务器：见<a href="https://github.com/PKU-YuanGroup/OpenAI4S/security/advisories" target="_blank" rel="noopener">安全公告</a>与 <a href="/docs/zh/security">Security 文档</a>。MIT 许可。',
    faq7_t: '可以装在哪些平台上？',
    faq7_d:
      'macOS Apple Silicon（ad-hoc 签名的 DMG）、Linux x86_64（独立 tarball）、经由 WSL2 的 Windows x86_64（ZIP）、PyPI（pip install openai4s，需 Python 3.11+，也适用于 Intel Mac 与 arm64 Linux），以及 GHCR 上的 linux/amd64 容器镜像，附 Docker Compose 与 Kubernetes 清单。不支持原生 Windows：程序会拒绝在那里启动内核。',
    faq8_t: '什么是 Auto Mode？',
    faq8_d:
      'Auto Mode 默认关闭（OPENAI4S_AUTO_MODE）。打开后它是一个有边界的预设，而不是完全放权：独立的审查者检查结果，修复代理可以修正，Permission Guardian 评估操作，全部受固定的预算上限约束。这些阶段各有自己的开关，需要单独启用；沙箱、出口、密钥与成本等硬性策略始终位于其上。',

    cred: '由北京大学—元空AI联合实验室推出。OpenAI4S 以开源方式独立复现了 Claude Science 的 Code-as-Action 设计、持久内核、宿主 RPC 协议与安全层（相关工作：CodeAct、ReAct）。科学 Skills 建立在 ColabFold / AlphaFold、ESM、OpenFold、Boltz、Chai、ProteinMPNN、DiffDock、Evo2、Borzoi、scGPT、scVI-tools 以及开放数据（NCBI、UniProt、RCSB PDB、EBI、OpenAlex、Crossref）之上。',
    cta_type: '代码即行动 · 内核即环境',
    // "two cuts" ≈ under ~US$2 (¥9.9/mo ≈ US$1.4), not "切割"
    cta_title_a: '用少于两美元的价格，',
    cta_title_b: '复刻 Claude Science。',
    cta_arch: '阅读架构',
    cta_foot: 'openai4s.org · MIT · 给科学家的开放 AI',

    footer_product: '产品',
    footer_docs: '文档',
    footer_project: '项目',
    footer_community: '社区',
    footer_note: '代码即行动 · 内核即环境 · MIT · openai4s.org',
  },
} as const;

export type UiKey = keyof typeof ui.en;
