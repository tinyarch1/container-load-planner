// 검사표(tests/cases.md)를 읽어 rules.js(화면과 같은 처리 코드)로 돌립니다.
// 하나라도 기대와 다르면 종료 코드 1(실패)로 끝납니다.
// 사용: node tests/check.js [--status 파일경로]
const fs = require('fs');
const path = require('path');
const R = require('../rules.js');

const md = fs.readFileSync(path.join(__dirname, 'cases.md'), 'utf8');
const cases = md.split(/\r?\n/).filter(l => /^\|\s*\d+\s*\|/.test(l)).map(l => {
  const c = l.split('|').slice(1, -1).map(x => x.trim());
  return { no: +c[0], kind: c[1], input: c[2], expect: c[3] };
});

const HEAD = '제품코드,롤직경,롤지폭,롤수량,확인일\n';
function actual(c) {
  if (c.kind === '데이터') {
    const r = R.processData(HEAD + c.input.split(' / ').join('\n') + '\n');
    let s = `제외 ${r.x} · 중복 ${r.y} · 표시 ${r.k}`;
    if (/남김 수량/.test(c.expect)) s += ` · 남김 수량 ${r.list[0] ? r.list[0].q : '없음'}`;
    if (/순서/.test(c.expect)) s += ` · 순서 ${r.list.map(x => x.key).join('>')}`;
    return s;
  }
  const m = c.input.match(/^(\S+) · 직경 (\d+) · 지폭 (\d+)$/);
  const p = R.plan(m[1], 1100, 1100, 120, +m[2], +m[3], 10, 150);
  return `컨테이너당 ${p.cap}`;
}

const EXPECT_LINES = 11; // 검사표 줄 수. 줄을 더하면 이 숫자도 같이 고칩니다.
let pass = 0; const fails = [];
for (const c of cases) {
  const a = actual(c);
  if (a === c.expect) pass++; else fails.push(`${c.no}번 줄 · 기대 [${c.expect}] · 실제 [${a}]`);
}
console.log(`${EXPECT_LINES}줄 중 통과 ${pass} (검사표 ${cases.length}줄)`);
fails.forEach(f => console.log('실패: ' + f));
const ok = fails.length === 0 && cases.length === EXPECT_LINES;
if (!ok && cases.length !== EXPECT_LINES) console.log(`실패: 검사표가 ${EXPECT_LINES}줄이 아닙니다(${cases.length}줄)`);

const i = process.argv.indexOf('--status');
if (i > 0 && ok) {
  const kst = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16).replace('T', ' ');
  const sha = (process.env.GITHUB_SHA || 'local').slice(0, 7);
  fs.writeFileSync(process.argv[i + 1], JSON.stringify({ updated: kst, pass, total: cases.length, sha }));
}
process.exit(ok ? 0 : 1);
