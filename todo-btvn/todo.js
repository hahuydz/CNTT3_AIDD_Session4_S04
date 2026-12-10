// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function laNgayHopLe(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [nam, thang, ngay] = text.split('-').map(Number);
  const d = new Date(Date.UTC(nam, thang - 1, ngay));
  return d.getUTCFullYear() === nam && d.getUTCMonth() === thang - 1 && d.getUTCDate() === ngay;
}

function add(args) {
  let due;
  let tenArgs = args;
  const viTriHan = args.lastIndexOf('--han');
  if (viTriHan !== -1) {
    if (viTriHan !== args.length - 2) fail('--han phải nằm ở cuối lệnh và cần một ngày sau nó.');
    due = args[args.length - 1];
    if (!laNgayHopLe(due)) fail(`Ngày không hợp lệ: "${due}".`);
    tenArgs = args.slice(0, viTriHan);
  }
  const title = tenArgs.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due) task.due = due;
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(due ? `Đã thêm #${task.id}: ${task.title} (hạn ${task.due})` : `Đã thêm #${task.id}: ${task.title}`);
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${t.due ? ` (hạn ${t.due})` : ''}`);
  }
}

function homNay() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function due(args) {
  const ngay = args.length > 0 ? args[0] : homNay();
  if (!laNgayHopLe(ngay)) fail(`Ngày không hợp lệ: "${ngay}".`);
  const data = load();
  const ds = [...data.tasks]
    .filter(t => !t.done && t.due && t.due <= ngay)
    .sort((a, b) => (a.due === b.due ? a.id - b.id : a.due < b.due ? -1 : 1));
  if (ds.length === 0) {
    console.log('Không có việc đến hạn.');
    return;
  }
  for (const t of ds) {
    const quaHan = t.due < ngay ? ', quá hạn' : '';
    console.log(`#${t.id} [ ] ${t.title} (hạn ${t.due}${quaHan})`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, due };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" [--han <YYYY-MM-DD>] | list | done <số> | due [<ngày>]');
}
commands[command](args);
