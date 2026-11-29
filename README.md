사이트: https://tinyarch1.github.io/container-load-planner/

# container-load-planner
컨테이너별 적재배치도 계산기 (가상 데이터) - 주경야독 FDE 훈련

## 검사와 배포 (v0.3.0)
- 검사표: tests/cases.md (10줄). 실행: `node tests/check.js` (하나라도 기대와 다르면 실패로 끝남)
- 화면과 검사는 같은 처리 코드 rules.js를 씀. 배포: .github/workflows/check-deploy.yml (검사 통과 시에만 배포, 매일 아침 07:17 한국 시각 자동 갱신)
- 화면 맨 아래에 「마지막 갱신 · 검사 10/10 통과 · 판」이 보임. 키·비밀값은 쓰지 않음
