// PostToolUse 훅: Claude가 Edit/Write로 수정한 파일에 prettier → eslint --fix 를 실행합니다.
// - 종료 코드 0: 성공이거나 대상이 아니라서 건너뜀
// - 종료 코드 2: 자동으로 고칠 수 없는 오류가 남음 (stderr 내용이 Claude에게 전달됨)
import { spawnSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

// 처리할 확장자
const TARGET_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".json",
  ".css",
])
// eslint가 검사하는 확장자 (json, css는 prettier만 적용)
const ESLINT_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"])
// 건너뛸 폴더
const SKIP_DIRS = new Set(["node_modules", ".next"])

// stdin 전체를 문자열로 읽음
function readStdin() {
  try {
    return readFileSync(0, "utf8")
  } catch {
    return ""
  }
}

// 대상 파일 경로를 Windows 셸에서도 안전하게 넘기도록 따옴표로 감쌈
function quote(value) {
  return `"${value.replaceAll('"', '\\"')}"`
}

// npx로 프로젝트에 설치된 도구를 실행 (설치되지 않았으면 내려받지 않고 실패)
function runNpx(tool, args, cwd) {
  return spawnSync(
    "npx",
    ["--no-install", tool, ...args.map(quote)],
    { cwd, encoding: "utf8", shell: true }
  )
}

// 실패 내용을 stderr로 내보내고 종료 코드 2로 끝냄
function fail(message) {
  process.stderr.write(`${message.trim()}\n`)
  process.exit(2)
}

// 1. 훅 입력(JSON)에서 파일 경로 읽기. 읽을 수 없으면 조용히 건너뜀
let filePath
try {
  filePath = JSON.parse(readStdin())?.tool_input?.file_path
} catch {
  process.exit(0)
}
if (typeof filePath !== "string" || filePath === "") process.exit(0)

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd()
const absolutePath = path.resolve(projectDir, filePath)
const relativePath = path.relative(projectDir, absolutePath)

// 2. 대상 여부 확인: 프로젝트 밖, 제외 폴더, 대상 외 확장자, 없는 파일은 건너뜀
if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
  process.exit(0)
}
if (relativePath.split(/[\\/]/).some((part) => SKIP_DIRS.has(part))) {
  process.exit(0)
}
const extension = path.extname(absolutePath).toLowerCase()
if (!TARGET_EXTENSIONS.has(extension)) process.exit(0)
if (!existsSync(absolutePath)) process.exit(0)

// 3. prettier --write (문법 오류 등으로 실패하면 내용을 Claude에게 전달)
const prettier = runNpx("prettier", ["--write", absolutePath], projectDir)
if (prettier.status !== 0) {
  fail(
    `prettier 실행 실패: ${relativePath}\n${prettier.stderr || prettier.stdout}`
  )
}

// 4. eslint --fix (고칠 수 없는 오류가 남으면 exit 1 이상으로 종료됨)
if (ESLINT_EXTENSIONS.has(extension)) {
  const eslint = runNpx("eslint", ["--fix", absolutePath], projectDir)
  if (eslint.status !== 0) {
    fail(
      `eslint가 자동으로 고치지 못한 오류가 있습니다: ${relativePath}\n` +
        `${eslint.stdout}${eslint.stderr}`
    )
  }
}

process.exit(0)
