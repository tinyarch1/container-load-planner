# container-load-planner
**사이트: https://tinyarch1.github.io/container-load-planner/**

**흐름 한 줄: 수출 물류 담당자가 컨테이너 종류와 롤 규격을 고르면, 컨테이너 한 대에 실리는 롤 수량과 적재 배치도가 화면에 보인다.**

컨테이너별 적재배치도 계산기 (가상 데이터만 사용) - 주경야독 FDE 훈련

## ① 무엇을 하는 사이트인지
- 컨테이너(20GP / 40GP / 40HC / 40RF)와 롤 직경 · 지폭 · 팔레트 규격을 넣으면 한 대에 실리는 롤 수량과 배치도를 계산해 보여 줍니다.
- 롤 규격 목록(CSV, 가상 데이터 33줄)을 불러오면 「원천 N → 제외 · 중복 → 표시 K」와 제외 · 중복 사유가 화면에 보입니다.
- 주소: https://tinyarch1.github.io/container-load-planner/ · 위의 흐름 한 줄을 처음부터 끝까지 해 보면 쓰는 법을 알 수 있습니다.

## ② 내 계정으로 가져가 켜는 법
1. 이 저장소 오른쪽 위 **Fork** 를 눌러 내 계정으로 복사합니다.
2. 내 저장소 **Settings → Pages → Source** 드롭다운에서 **GitHub Actions** 를 고릅니다(고르면 바로 저장되고 Save 버튼은 없습니다).
3. **Actions 탭**에서 「I understand my workflows, go ahead and enable them」으로 워크플로를 켭니다 (fork한 저장소는 꺼져 있습니다).
4. 왼쪽 **check-deploy** 를 눌렀을 때 위쪽에 「This workflow is disabled」가 보이면 **Enable workflow** 도 누릅니다. 이것을 눌러야 예약 실행이 켜지고 **Run workflow** 버튼이 나타납니다.
5. **Run workflow** → 팝업 안의 초록 **Run workflow** 를 한 번 더 누르고 2~3분 기다립니다.
6. Settings → Pages 위쪽에 보이는 내 주소(https://내아이디.github.io/container-load-planner/)가 열리면 성공입니다.

## ③ 무엇이 언제 자동으로 도는지
| 무엇 | 언제 | 결과 |
|---|---|---|
| 검사표 11줄 검사 (tests/check.js) | PR을 열거나 고칠 때 · main에 병합될 때 · 매일 예약 · 수동 실행 | 하나라도 틀리면 빨강 |
| 배포 (사이트 새로 올리기) | main 병합 · 매일 예약 · 수동 실행 (검사가 통과했을 때만) | 화면 맨 아래 「마지막 갱신 · 검사 11/11 통과 · 판」이 바뀜 |
| 예약 | 매일 07:17 한국 시각 (실제로는 늦게 돌 수 있음) | 화면의 마지막 갱신 시각이 바뀜 |
| 실패 알림 | main 병합 · 예약 · 수동 실행에서 검사 또는 배포가 실패했을 때만 | 「[자동] 실행 실패 — 날짜 · 실행 링크」 이슈가 자동으로 열리고, GitHub 알림 설정에 따라 메일도 옴 |

**Fork에서의 주의 (실패 알림):** fork한 저장소는 Issues가 꺼져 있어 이슈가 열리지 못하고 알림 단계(notify-failure)만 빨강으로 보일 수 있습니다. 이슈로 받으려면 내 저장소 **Settings → General → Features → Issues** 를 켜세요. 켜지 않아도 Actions 탭의 빨강으로 실패는 알 수 있습니다.

## ④ 데이터 규칙과 검사표의 위치, 규칙을 바꾸는 순서
- 데이터 규칙 설명: docs/data/RULES.md · 데이터: docs/data/rolls.csv · 손 정답: tests/cases.md (같은 파일이 검사표입니다)
- 처리 코드(규칙)는 rules.js 한 곳에만 있고, 화면(index.html)과 검사(tests/check.js)가 같은 코드를 씁니다.
- 검사표: tests/cases.md (11줄, 손으로 먼저 계산한 기대값. 11번은 「직경 큰 순」 정렬 방향을 확인하는 줄입니다. 줄을 더하면 tests/check.js의 EXPECT_LINES 숫자도 같이 고칩니다)
- 규칙을 바꾸는 순서: ① RULES.md와 검사표에 기대값을 먼저 적는다 → ② 브랜치에서 rules.js를 고치고 PR을 연다 → ③ PR의 검사가 초록인지 본다 → ④ 병합한다 → ⑤ 사이트 맨 아래 판(커밋 7자리)이 바뀌었는지 확인한다.
- 빨강인 채로 main에 들어갔다면: 병합한 PR 화면의 **Revert** 버튼으로 되돌림 PR을 만들어 병합합니다.
- 키 · 비밀값 · 회사 자료는 쓰지 않습니다.
