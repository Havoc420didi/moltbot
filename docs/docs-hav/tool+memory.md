## Tools 和 Memory 在 Agent 消息处理流程中的角色

### Tools 系统

在这个项目中，Tools 是一个关键组件，允许 AI 模型与外部系统交互。主要特点包括：

1. **工具定义和注册**：
   - 基础工具（如 [read](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/system-prompt.ts#L182-L182), [write](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/system-prompt.ts#L183-L183), [exec](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/system-prompt.ts#L189-L189), [web_search](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/system-prompt.ts#L191-L191) 等）通过 [createMoltbotCodingTools](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/pi-tools.ts#L106-L421) 函数创建
   - 插件工具可以在扩展中动态注册
   - 工具名称是大小写敏感的，必须按确切格式调用

2. **工具策略和过滤**：
   - 支持多层级策略：全局、提供者级别、代理级别、沙箱级别和子代理级别
   - 可通过 `tools.allow`, `tools.deny`, `tools.alsoAllow` 等进行细粒度控制
   - 工具策略逐层应用，最严格的限制生效

3. **工具执行流程**：
   - 当 AI 模型决定调用工具时，系统会触发 [handleToolExecutionStart](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/pi-embedded-subscribe.handlers.tools.ts#L29-L104)
   - 执行期间可能有更新事件 [handleToolExecutionUpdate](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/pi-embedded-subscribe.handlers.tools.ts#L106-L136)
   - 执行结束后触发 [handleToolExecutionEnd](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/pi-embedded-subscribe.handlers.tools.ts#L138-L219)
   - 工具结果可以传递回 AI 模型进行下一步决策

4. **沙箱支持**：
   - 在沙箱环境中，工具会被适配为沙箱版本（如 [createSandboxedReadTool](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/pi-tools.read.ts#L249-L252)）
   - 沙箱工具只能访问受限环境中的资源

### Memory 系统

Memory 系统提供了长期记忆能力，让 AI 能够记住之前的对话和重要信息：

1. **记忆存储**：
   - 主要存储在 `MEMORY.md` 和 `memory/*.md` 文件中
   - 支持 SQLite 或 LanceDB 等向量数据库存储
   - 记忆包含类别（偏好、决策、实体、事实等）

2. **记忆检索工具**：
   - `memory_search`: 语义搜索记忆库中的相关信息
   - `memory_get`: 获取特定记忆文件的指定内容

3. **自动记忆捕获**：
   - 当 `autoCapture` 启用时，系统会自动分析对话内容
   - 符合触发条件的信息（如偏好、决策、联系方式等）会被存储
   - 通过向量化嵌入实现语义匹配

4. **自动记忆召回**：
   - 当 `autoRecall` 启用时，系统会在新对话开始前自动检索相关记忆
   - 将相关记忆注入到系统提示中作为上下文

### 在消息处理流程中的集成

在消息处理流程中，Tools 和 Memory 系统被深度集成：

1. **系统提示生成**：
   - 在 [buildAgentSystemPrompt](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/system-prompt.ts#L128-L553) 函数中，如果检测到 `memory_search` 和 `memory_get` 工具可用，则添加记忆召回指导
   - 提示 AI 在回答关于历史工作、决策、日期、人名、偏好或待办事项的问题前先搜索记忆

2. **工具可用性检查**：
   - 在创建 agent 运行环境时，根据配置和策略确定哪些工具对当前会话可用
   - 工具列表被传递给 AI 模型，告知其可用的功能

3. **上下文注入**：
   - 在 [runEmbeddedPiAgent](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/agents/pi-embedded-runner.test.ts#L89-L89) 执行前，可能会通过插件或系统机制注入记忆上下文
   - 这确保了 AI 在处理新消息时能参考相关的历史信息

4. **内存压缩**：
   - 当会话上下文变得过大时，系统会自动执行内存压缩
   - [runMemoryFlushIfNeeded](file:///Users/havocrao/Documents/Projects/agents/moltbot/src/auto-reply/reply/agent-runner-memory.ts#L26-L192) 函数负责在必要时启动内存清理过程
   - 通过专门的提示让 AI 决定哪些信息值得保留，哪些可以丢弃

5. **生命周期管理**：
   - 在会话开始前可能触发记忆召回（`before_agent_start` 钩子）
   - 在会话结束后可能触发记忆捕获（`agent_end` 钩子）
   - 确保重要信息被保存以供将来使用

这种设计使得 agent 不仅能处理当前消息，还能利用历史记忆和各种外部工具来提供更智能、更个性化的回应。Tools 和 Memory 系统共同构成了一个强大的扩展框架，使 AI 能够执行复杂任务并与外部世界互动。