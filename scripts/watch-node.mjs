#!/usr/bin/env node
import { spawn, spawnSync } from "node:child_process";
import process from "node:process";

const args = process.argv.slice(2);
const env = { ...process.env };
const cwd = process.cwd();
const compiler = env.CLAWDBOT_TS_COMPILER === "tsc" ? "tsc" : "tsgo";
const projectArgs = ["--project", "tsconfig.json"];

const initialBuild = spawnSync("pnpm", ["exec", compiler, ...projectArgs], {
  cwd,
  env,
  stdio: "inherit",
});

if (initialBuild.status !== 0) {
  process.exit(initialBuild.status ?? 1);
}

const watchArgs =
  compiler === "tsc"
    ? [...projectArgs, "--watch", "--preserveWatchOutput"]
    : [...projectArgs, "--watch"];

const compilerProcess = spawn("pnpm", ["exec", compiler, ...watchArgs], {
  cwd,
  env,
  stdio: "inherit",
});

// 增加一个标志来跟踪是否正在退出
let exiting = false;

// 添加延迟函数，用于等待进程完成终止
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 改进清理函数，确保完全终止所有进程
async function cleanup(code = 0) {
  if (exiting) return;
  exiting = true;
  
  console.log("Shutting down processes...");
  
  // 先尝试优雅地终止进程
  if (nodeProcess && !nodeProcess.killed) {
    nodeProcess.kill("SIGTERM");
  }
  
  if (compilerProcess && !compilerProcess.killed) {
    compilerProcess.kill("SIGTERM");
  }
  
  // 等待一小段时间让进程响应终止信号
  await delay(500);
  
  // 如果进程仍未终止，强制终止
  if (nodeProcess && !nodeProcess.killed) {
    nodeProcess.kill("SIGKILL");
  }
  
  if (compilerProcess && !compilerProcess.killed) {
    compilerProcess.kill("SIGKILL");
  }
  
  process.exit(code);
}

const nodeProcess = spawn(process.execPath, ["--watch", "moltbot.mjs", ...args], {
  cwd,
  env,
  stdio: "inherit",
});

process.on("SIGINT", async () => await cleanup(130));
process.on("SIGTERM", async () => await cleanup(143));

compilerProcess.on("exit", async (code) => {
  if (exiting) return;
  await cleanup(code ?? 1);
});

nodeProcess.on("exit", async (code, signal) => {
  if (exiting) return;
  if (signal) {
    await cleanup(128 + (signal === 'SIGTERM' ? 15 : 1)); // standard signal exit codes
  } else {
    await cleanup(code ?? 1);
  }
});