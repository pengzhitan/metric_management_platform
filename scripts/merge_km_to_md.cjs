const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');

// 13个KM文件，严格按章节顺序
const kmFiles = [
  'public\\km\\华为数字化转型之道-第1章-数字化转型，华为的战略选择.km',
  'public\\km\\华为数字化转型之道-第2章-数字化转型框架.km',
  'public\\km\\华为数字化转型之道-第3章-愿景驱动的数字化转型规划.km',
  'public\\km\\华为数字化转型之道-第4章-用变革的方法确保规划落地.km',
  'public\\km\\华为数字化转型之道-第5章-视IT为投资，用产品思维管理IT.km',
  'public\\km\\华为数字化转型之道-第6章-数字化重构业务运作模式.km',
  'public\\km\\华为数字化转型之道-第7章-数字化作业：减少业务高能耗点.km',
  'public\\km\\华为数字化转型之道-第8章-数字化交易：让做生意简单、高效.km',
  'public\\km\\华为数字化转型之道-第9章-数字化运营：实现业务运营模式升级.km',
  'public\\km\\华为数字化转型之道-第10章-数字化办公：构建全方位的连接与协同.km',
  'public\\km\\华为数字化转型之道-第11章-统一的数据底座.km',
  'public\\km\\华为数字化转型之道-第12章-云化数字平台.km',
  'public\\km\\华为数字化转型之道-第13章-变革治理体系.km',
];

const destRel = 'public\\documents\\华为数字化转型之道-完整版.md';
const destPath = path.join(repoRoot, destRel);

function readJson(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(content);
}

function toMarkdownFromNode(node, level) {
  const lines = [];
  const text = node && node.data && typeof node.data.text === 'string' ? node.data.text : '';
  if (text) {
    const hLevel = Math.min(level, 6);
    lines.push(`${'#'.repeat(hLevel)} ${text}`);
  }
  const children = (node && node.children) || [];
  for (const child of children) {
    lines.push(...toMarkdownFromNode(child, level + 1));
  }
  return lines;
}

function convertKmFileToMarkdown(fileFullPath) {
  const data = readJson(fileFullPath);
  const root = data.root;
  const lines = toMarkdownFromNode(root, 1);
  return lines.join('\n\n');
}

function ensureDirExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function main() {
  const resultSections = [];
  for (const rel of kmFiles) {
    const fullPath = path.join(repoRoot, rel);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`文件不存在: ${fullPath}`);
    }
    const md = convertKmFileToMarkdown(fullPath);
    resultSections.push(md);
  }
  // 章节间添加水平分隔线，确保过渡
  const finalMd = resultSections.join('\n\n---\n\n');
  ensureDirExists(path.dirname(destPath));
  fs.writeFileSync(destPath, finalMd, 'utf8');
  console.log(`已生成: ${destPath}`);
}

try {
  main();
} catch (e) {
  console.error(e.stack || e.message || String(e));
  process.exit(1);
}