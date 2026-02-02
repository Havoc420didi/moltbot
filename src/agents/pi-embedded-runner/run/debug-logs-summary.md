// 汇总临时日志修改，便于调试追踪
// 来源于以下文件的测试/调试日志修改:
// - /Users/havocrao/Documents/Projects/agents/moltbot/node_modules/@mariozechner/pi-coding-agent/dist/core/agent-session.js
// - /Users/havocrao/Documents/Projects/agents/moltbot/node_modules/.pnpm/@mariozechner+pi-agent-core@0.49.3_ws@8.19.0_zod@4.3.6/node_modules/@mariozechner/pi-agent-core/dist/agent.js
// - /Users/havocrao/Documents/Projects/agents/moltbot/node_modules/.pnpm/@mariozechner+pi-agent-core@0.49.3_ws@8.19.0_zod@4.3.6/node_modules/@mariozechner/pi-agent-core/dist/agent-loop.js
// - /Users/havocrao/Documents/Projects/agents/moltbot/dist/agents/pi-embedded-runner/run/attempt.js

// 在 agent.js 中添加的日志 (第111行附近)
// this._sublog.debug('Hello! Agent sublog set.');

// 在 agent.js 中添加的日志 (第310-311行附近)
// this._sublog.debug('this._state.messages:\n' + this._state.messages.map(m => m.content.map(c => c.type + ': ' + (c.text || c.data)).join('\n')).join('\n')); // TEST
// this._sublog.debug('Starting agent loop with context messages:\n' + context.messages.map(m => m.role + ': ' + m.content.map(c => c.type + ': ' + (c.text || c.data)).join('\n')).join('\n')); // TEST

// 在 agent-session.js 中添加的日志 (第403-404行附近)
// options.logger?.debug('prompt messages:\n' + messages.map(m => m.content.map(c => c.type + ': ' + (c.text || c.data)).join('\n')).join('\n'))
// this.agent.setSublog(options.logger); // TEST

// 在 agent-session.js 中添加的日志 (第120-121行附近)
// this._sublog.debug('Hello! Agent sublog set.');
// options.logger?.debug('resetting system prompt:\n' + result.systemPrompt)

// 在 agent-session.js 中添加的日志 (第125-126行附近)
// Ensure we're using the base prompt (in case previous turn had modifications)
// this.agent.setSystemPrompt(this._baseSystemPrompt);
// options.logger?.debug('resetting system prompt to base:\n' + this._baseSystemPrompt);

// 在 agent-loop.js 中添加的日志 (第170-171行附近)
// logger?.debug(`assistant message: ${message.content.map(c => c.type + ': ' + (c.text || c.data)).join('\n')}`) // TEST

// 在 attempt.js 中添加的日志 (第203-204行附近)
// log.debug("assistantTexts:\n" + JSON.stringify(assistantTexts));
// log.debug("Embedded run subscription created:\n" + JSON.stringify(toolMetas));

// 在 attempt.js 中添加的日志 (第252-253行附近)
// log.debug(`hooks: prepended context to prompt (${hookResult.prependContext.length} chars)`);

// 在 attempt.js 中添加的日志 (第261-263行附近)
// cacheTrace?.recordStage("prompt:before", {
//     prompt: effectivePrompt,
//     messages: activeSession.messages,
// });
// log.debug(`prompt/before: ${effectivePrompt} \nmessages: ${JSON.stringify(activeSession.messages, null, 2)}`);

// 在 attempt.js 中添加的日志 (第303行附近)
// log.debug('Prompt without images:\n' + effectivePrompt)

// 在 attempt.js 中添加的日志 (第304行附近)
// INFO: 此函数路径 /Users/havocrao/Documents/Projects/agents/moltbot/node_modules/@mariozechner/pi-coding-agent/dist/core/agent-session.js:390

// 在 attempt.js 中添加的日志 (第316行附近)
// INFO prompt end
// log.debug(`embedded run prompt end: runId=${params.runId} sessionId=${params.sessionId} durationMs=${Date.now() - promptStartedAt}`);

// 在 attempt.js 中添加的注释
// STAGE 孤立信息 checkout； // THINk 检测并修复会话树中的孤立用户消息，防止出现连续的用户对话轮次。如果发现孤立的用户消息，则切换到其父节点或重置叶子节点。
// BUG 但是还没注意到这里的变化。

// 在 attempt.js 中添加的注释
// TEST
// log.debug(`embedded run skills loaded: runId=${params.runId} sessionId=${params.sessionId} skillsPrompt=\n${skillsPrompt}`);

// 在 attempt.js 中添加的注释
// TEST
// log.debug("Tools raw:\n" + JSON.stringify(toolsRaw));

// 在 attempt.js 中添加的注释
// TEST
// log.debug("Embedded Tools: \n" + JSON.stringify(builtInTools));
// log.debug("Embedded All Custom Tools: \n" + JSON.stringify(allCustomTools));

// 在 attempt.js 中添加的注释
// TEST
// log.debug("Embedded System Prompt Report:\n" + JSON.stringify(systemPromptReport, null, 2));
// log.debug(`Embedded System Prompt:\n${systemPrompt}`);

// 在 attempt.js 中添加的注释
// INFO think-level 设计。 - 对 model think 能力的 prompt 级别限制？

// 在 attempt.js 中添加的注释
// INFO 目前测试这里还没有明显的文本

// 在 attempt.js 中添加的注释
// INFO 实际上，总是 空数组？

// 在 attempt.js 中添加的注释
// Only pass images option if there are actually images to pass
// This avoids potential issues with models that don't expect the images parameter // STAGE 实际请求

// 这些日志主要用于调试以下方面：
// 1. Agent 内部状态变化
// 2. 提示词处理过程
// 3. 消息流转情况
// 4. 工具调用情况
// 5. 会话管理状态
// 6. 图像处理过程
// 7. 错误处理流程

export const DEBUG_LOG_SUMMARY = {
  agentJs: [
    "Agent sublog initialization",
    "State messages content logging",
    "Context messages logging in agent loop"
  ],
  agentSessionJs: [
    "Prompt messages logging",
    "System prompt resetting",
    "Base system prompt resetting",
    "Agent sublog setting"
  ],
  agentLoopJs: [
    "Assistant message content logging"
  ],
  attemptJs: [
    "Assistant texts logging",
    "Tool metas logging",
    "Hooks context prepending logging",
    "Prompt before stage logging",
    "Skills loading logging",
    "Tools raw logging",
    "Tools custom and built-in logging",
    "System prompt report and content logging",
    "Prompt without images logging",
    "Prompt end timing logging"
  ]
};

console.log("Debug logs summary:", DEBUG_LOG_SUMMARY);