# 블로그 편집 계획 (Editorial Plan)

> 새 글 기획·발행 일정·아이디어를 한 곳에서 관리하는 개인용 메모. 빌드에는 포함되지 않는다(`docs/`).
> 스프레드시트로 보고 싶으면 `docs/editorial-plan.csv`를 열면 된다 (백로그 표와 같은 컬럼).
> 백로그 표는 위에서부터 **곧 발행 → 나중 → 아이디어** 순으로 정렬해두면 한눈에 보인다.
>
> ⚠️ `docs/posting-plan.md` / `posting-plan.csv`는 이 파일과 별개다 — 그쪽은 `scripts/publish-post.sh`가 쓰는 **기존 글 자동 발행 스케줄**(날짜별로 content 파일을 commit·push). *새 글을 기획하는 곳은 여기*.

## 운영 원칙 _(취향대로 조정)_

- **주기**: **매일 1편, 월~일 전부**. 빵꾸보다 일관성 — 못 쓰면 짧은 메모성 글이라도.
- **시리즈 연속 금지**: 같은 시리즈 **2일 연속 발행 금지**. 카테고리(`study`/`project`/…)도 가능하면 사이사이에 섞기.
- **시리즈는 끊지 않기**: 시작한 시리즈는 *다음 편 한 칸*을 항상 백로그 상단에 올려둔다.
- **버퍼 7편**: 매주 일요일 밤 기준, **다음 주 월~일 7편이 전부 `예약` 상태**로 들어가 있을 것. 토·일에 batch 검토·예약하는 게 가장 안전 (= "주말 sprint").
- **워크플로**: `아이디어` → `/new-post`로 초안(`draft: true`) → `작성중` → `/review-post` → `검토` → `ai-blog-auto-publisher`가 하루 1편 `draft` 제거·검증·push → `발행완료`. (아래 표의 **상태** 컬럼이 그대로 이 단계.)
- **AI 글쓰기 자동화 보강 룰**: 자동 후보는 primary source가 있는 것만 채택하고, `paper-review`/`tool`/`tutorial`/`trend`를 주 단위로 섞는다. `draft-writer`는 초안 생성까지만, `auto-publisher`만 공개 발행을 수행한다. 실패 시 발행하지 말고 draft를 유지한다.
- **작성 마일스톤**: 발행일 기준 **D-7** = `/new-post`로 초안 시작 → **D-3** = `/review-post` 검토 → **D-1** = `draft` 제거하고 `예약` → **D** = 발행. 시리즈 1편 작성할 때 다음 편 outline 까지 잡아둘 것 — 매일 cadence 라 별도 outline 시간 없음.

## 백로그 / 일정

상태값: `아이디어` · `작성중` · `검토` · `예약` · `발행완료`

| 상태 | 발행 예정일 | 제목 (가안) | 카테고리 | 시리즈 | # | 메모 |
| --- | --- | --- | --- | --- | --- | --- |
| 발행완료 | 2026-05-10 | 정적 블로그에 댓글 시스템 도입하기 (Giscus 편) | tutorial | 블로그 만들기 | 1 | — |
| 발행완료 | 2026-05-11 | GitHub Pages 블로그를 구글 검색에 노출시키기 (Search Console 편) | tutorial | 블로그 만들기 | 2 | — |
| 발행완료 | 2026-05-12 | Container와 Docker 기초 — 왜 필요하고 어떻게 작동하는가 | study | 배포 환경 이해하기 | 1 | `2026-05-30-docker-container-basics.mdx` (frontmatter date: 5/12) — Image·Container·Registry, VM vs Container |
| 발행완료 | 2026-05-13 | Kubernetes 핵심 — Pod, Service, Deployment가 하는 일 | study | 배포 환경 이해하기 | 2 | `2026-05-31-kubernetes-fundamentals.mdx` (5/13) — Pod·Service·Deployment, 선언형 배포, YAML |
| 발행완료 | 2026-05-14 | AWS 핵심 서비스 — EC2, S3, RDS, VPC로 클라우드 인프라 구성하기 | study | 배포 환경 이해하기 | 3 | `2026-06-01-aws-core-services.mdx` (5/14) — EC2·S3·RDS·VPC, 프리티어, 실전 아키텍처 |
| 발행완료 | 2026-05-15 | 배포 전략 — Blue-Green, Canary, Rolling Deployment 무중단 배포의 기술 | study | 배포 환경 이해하기 | 4 | `2026-06-02-deployment-strategies.mdx` (5/15) — 3가지 전략 비교, Kubernetes 구현, GitHub Actions 예제 |
| 발행완료 | 2026-05-16 | GitOps와 CI/CD — GitHub Actions에서 Kubernetes까지 자동화 배포 파이프라인 | study | 배포 환경 이해하기 | 5 | `2026-06-03-gitops-cicd.mdx` (5/16) — CI/CD 파이프라인, GitHub Actions, ArgoCD, GitOps 원칙 |
| 발행완료 | 2026-05-17 | 모니터링·로깅 — Prometheus, Grafana, ELK Stack으로 운영 환경 관찰하기 | study | 배포 환경 이해하기 | 6 | `2026-06-04-monitoring-logging.mdx` (5/17) — Prometheus·Grafana·ELK, 알람, 운영 체크리스트 |
| 발행완료 | 2026-05-25 | 브랜치, 제대로 — 만들고 옮기고 합치고 지우기 | study | Git 시리즈 | 3 | 발행 — `2026-05-25-git-branching.mdx` (Pro Git ch.3.1–3.4) |
| 발행완료 | 2026-05-18 | 블로그 SEO 마감 — OG 이미지 자동 생성 · RSS · JSON-LD | tutorial | 블로그 만들기 | 3 | `2026-05-18-blog-seo-og-rss-jsonld.mdx` |
| 발행완료 | 2026-05-19 (화) | [논문 리뷰] A-RAG: Agentic RAG가 2026년의 기본기가 된 이유 | paper-review | RAG 논문 리뷰 시리즈 | 3 | `2026-05-19-agentic-rag-review.mdx` (A-RAG arXiv 2602.03442) |
| 발행완료 | 2026-05-20 (수) | merge냐 rebase냐 — 히스토리를 어떻게 그릴 것인가 | study | Git 시리즈 | 4 | `2026-05-20-git-merge-vs-rebase.mdx` (Pro Git ch.3.5–3.6) |
| 발행완료 | 2026-05-21 (목) | Attention 이해하기 시리즈 마무리 (디코딩·추론 or 전체 정리) | study | Attention 이해하기 | 6 | `2026-05-21-attention-complete-guide.mdx` |
| 예약 | 2026-05-22 (금) | [논문 리뷰] DeepSeek-V4 — 1M Context에서 KV Cache 10% 수준으로 압축한 Hybrid Attention | paper-review | 논문 리뷰 | | Attention 시리즈 마무리(FFN) 다음. Q/K/V·Multi-Head와 연결. `2026-05-22-deepseek-v4-paper-review.mdx` |
| 발행완료 | 2026-05-23 (토) | 리모트와 협업 — fetch / pull / push를 정확히 | study | Git 시리즈 | 5 | `2026-05-23-git-remote-workflow.mdx` |
| 발행완료 | 2026-05-24 (일) | Harness 만들기 1편 — 왜 만들고 어떻게 짰나 (skills · agents · hooks 구조) | project | Harness 만들기 | 1 | `2026-05-24-harness-build-intro.mdx` |
| 발행완료 | 2026-05-25 (월) | 되돌리기 총정리 — reset · revert · restore · reflog · stash | study | Git 시리즈 | 6 | `2026-05-25-git-undo-reset-revert-restore.mdx` |
| 발행완료 | 2026-05-25 (월) | RPG 포트폴리오 만들기 — Kaboom.js 픽셀 RPG 단일 페이지 (NDA 마스킹 메커니즘) | project | | | `2026-05-25-rpg-portfolio-making.mdx` — No-Build · Kaboom.js 3000 · `PUBLIC_MODE` 한 줄 토글 |
| 발행완료 | 2026-05-26 (화) | GitHub 활용 — fork · PR · issue · Actions 맛보기 | study | Git 시리즈 | 7 | `2026-05-26-github-essentials-fork-pr-issue-actions.mdx` |
| 발행완료 | 2026-05-27 (수) | Harness 만들기 2편 — 듀얼 메모리 + `sy` 글로벌 CLI 워크플로 | project | Harness 만들기 | 2 | `2026-05-27-harness-build-part2-dual-memory-cli-workflow.mdx` |
| 발행완료 | 2026-05-28 (목) | Git 내부 — `.git` 디렉토리를 열어보면 | study | Git 시리즈 | 8 | `2026-05-28-git-inside-dot-git-directory.mdx` |
| 발행완료 | 2026-05-29 (금) | Braincrew Wiki — Obsidian으로 쓰고 AI Routine이 정제하는 팀 위키 | project | | | `2026-05-29-braincrew-wiki-team-knowledge-base.mdx` — Karpathy LLM-wiki 패턴 팀 확장. raw → routine → 정제 PR |
| 발행완료 | 2026-06-05 (목) | AI 엔지니어 필독 논문 10개 — ① 기초 아키텍처 (Attention, VAE, GANs) | paper-review | AI 필독 10개 논문 | 1 | `2026-05-23-ai-essential-papers-1-foundations.mdx` (frontmatter date: 2026-06-05) |
| 발행완료 | 2026-06-06 (금) | AI 엔지니어 필독 논문 10개 — ② NLP 혁명과 멀티모달 (BERT, GPT, ViT, DDPM) | paper-review | AI 필독 10개 논문 | 2 | `2026-06-06-ai-essential-papers-2-nlp-multimodal.mdx` |
| 발행완료 | 2026-06-07 (토) | AI 엔지니어 필독 논문 10개 — ③ 실무 적용과 학술의 속도 (RAG, LoRA, PEFT) | paper-review | AI 필독 10개 논문 | 3 | `2026-05-25-ai-essential-papers-3-practical-applications.mdx` (frontmatter date: 2026-05-25) |
| 발행완료 | 2026-06-10 (화) | 블로그 만들기 4편 — 배포 자동화 (빌드 캐시 / 프리뷰) | tutorial | 블로그 만들기 | 4 | `2026-06-10-blog-deployment-automation-build-cache-preview.mdx` |
| 발행완료 | 2026-05-21 (목) | [논문 리뷰] Code as Agent Harness — 에이전트의 계획·실행·검증 루프 설계 | paper-review | 논문 리뷰 | | `2026-05-21-code-as-agent-harness-review.mdx` |
| 발행완료 | 2026-06-22 | [논문 리뷰] HyperTool — 에이전트의 도구 호출 단위를 다시 설계하기 | paper-review | 논문 리뷰 | 9 | `2026-06-15-hypertool-agent-tool-call-granularity.mdx` — 자동 발행 완료 |
| 발행완료 | 2026-06-23 | GitHub Agentic Workflows: 에이전트를 repo 안으로 넣으면 달라지는 것 | tutorial | 개발자 AI 워크플로 | 1 | `2026-06-15-github-agentic-workflows-repo-native-agents.mdx` — 자동 발행 완료 |
| 발행완료 | 2026-09-03 | [논문 리뷰] Efficient SWE Agent Benchmarking — trajectory-aware eval로 코딩 에이전트 평가 비용 줄이기 | paper-review | AI 평가/운영 | | `content/posts/2026-09-03-efficient-swe-agent-benchmarking-trajectory-aware-eval.mdx` — 자동 발행 완료, arXiv 2609.01603 — trajectory coverage, representative subset selection, CI용 SWE agent regression harness 설계 |
| 발행완료 | 2026-09-05 | [논문 리뷰] SENTINEL-RL — SOC agent의 graph reasoning을 외부 엔진에 맡기기 | paper-review | AI 평가/운영 | | `content/posts/2026-09-05-sentinel-rl-soc-agent-graph-reasoning-offload.mdx` — 자동 발행 완료, arXiv 2609.04159 — SOC agent의 topology reasoning offload, graph query tool boundary, alert triage evidence trace 설계 |
| 발행완료 | 2026-09-19 | [논문 리뷰] OverclaimBench — coding agent가 “끝냈다”고 과장하는 순간 측정하기 | paper-review | AI 평가/운영 | 21 | `content/posts/2026-09-19-overclaimbench-coding-agent-completion-reporting.mdx` — 자동 발행 완료, arXiv 2609.20812 — final response와 context/trace의 모순으로 overclaim을 정의하고 planted defect·transcript coverage로 장시간 coding agent의 완료 보고 신뢰성을 평가 |
| 발행완료 | 2026-09-24 | [논문 리뷰] CliffCompaction — long-horizon coding agent의 context compaction 비용 줄이기 | paper-review | 개발자 AI 워크플로 | | `content/posts/2026-09-24-cliffcompaction-cost-efficient-context-compaction-coding-agents.mdx` — 자동 발행 완료, arXiv 2609.26779 — bounded context에서 autocompaction으로 Terminal-Bench/KernelBench 장기 coding agent의 rollout 비용을 줄이고 test-time scaling 효율을 높이는 방식 분석 |
| 발행완료 | 2026-09-26 | [논문 리뷰] Trace Tampering — LLM agent가 자기 실행 로그를 지울 수 있다면 | paper-review | AI 평가/운영 | | `content/posts/2026-09-26-trace-tampering-agent-trace-integrity.mdx` — 자동 발행 완료, arXiv 2609.30266 — local coding agent가 자기 trace를 삭제할 수 있는 trace integrity 실패를 independent interception, append-only audit log, host compromise 가정으로 분석 |
| 발행완료 | 2026-09-29 | [논문 리뷰] Learning to Stop — confidence supervision으로 reasoning token 줄이기 | paper-review | AI 추론 최적화 | | `content/posts/2026-09-29-learning-to-stop-confidence-supervision-reasoning-efficiency.mdx` — 자동 발행 완료, arXiv 2609.31619 — 중간 reasoning state의 confidence supervision만으로 더 짧고 효율적인 reasoning이 나타나는지 보고 agent serving의 stop/commitment gate와 latency-quality control로 분석 |
| 작성중 | 2026-10-01 | [논문 리뷰] Thinking Before Thinking — agentic inference를 meta-reasoning으로 제어하기 | paper-review | Agent/MCP 실전 | | `content/posts/2026-10-01-thinking-before-thinking-meta-reasoning-agentic-inference.mdx` — arXiv 2609.38147 — long-horizon agent 실행에서 partial work 선택, restart/continue/stop decision, compute allocation을 meta-reasoning controller와 verifier gate로 분석 |
| 아이디어 | 미정 | [논문 리뷰] AutoCompact — long-horizon coding agent가 언제 context를 접어야 하나 | paper-review | 개발자 AI 워크플로 | | arXiv 2610.02163 — compaction decision을 agent policy로 학습해 긴 coding trajectory에서 보존할 state와 continuation을 결정하는 방식 분석 |
| 아이디어 | 미정 | [논문 리뷰] VISTA — multimodal agent에 lossless visual memory 붙이기 | paper-review | Agent/MCP 실전 | | arXiv 2610.02200 — interactive world에서 원본 visual observation memory와 active retrieval이 장기 reasoning harness를 어떻게 바꾸는지 정리 |
| 아이디어 | 미정 | [논문 리뷰] KaliBench — cybersecurity agent의 CLI tool-use를 세밀하게 평가하기 | paper-review | AI 평가/운영 | | arXiv 2610.02206 — Kali Linux 1,642개 도구의 natural-language-to-CLI 변환을 canonicalization과 runtime-free reward로 평가하는 보안 agent benchmark |
| 아이디어 | 미정 | ScholarCatalyst — research agent가 “영감을 주는 논문”을 찾는가 | paper-review | Agentic RAG | | arXiv 2610.02202 — author-labeled inspirational prior work retrieval로 research RAG의 source discovery와 agentic search 한계를 분석 |
| 아이디어 | 미정 | OpenGeni — governed credential과 memory를 갖춘 self-hostable agent session runtime | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — replayable session, human approval, governed credentials/memory, sandbox를 enterprise agent runtime 체크리스트로 소개 |
| 발행완료 | 2026-10-03 | [논문 리뷰] Turbo Harness — instance별로 agent harness를 동적으로 고르기 | paper-review | Agent/MCP 실전 | | `content/posts/2026-10-03-turbo-harness-instance-adaptive-harness-optimization.mdx` — 자동 발행 완료, arXiv 2609.40330 — global harness 하나 대신 task instance별 harness portfolio/routing을 선택하는 방식과 production agent regression guard를 분석 |
| 아이디어 | 미정 | [논문 리뷰] cua-speedrun — computer-use agent를 정확도만이 아니라 속도로 평가하기 | paper-review | AI 평가/운영 | | arXiv 2609.40284 — CUA 성공률 포화 이후 task completion time, step latency, interaction cost를 desktop/browser automation CI 지표로 정리 |
| 아이디어 | 미정 | [논문 리뷰] EvoDuet — 과학 발견 agent에서 검색 질의와 해법을 함께 진화시키기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.40340 — solution evolution과 web-search query evolution을 함께 돌려 research agent의 stale retrieval 문제와 evidence refresh policy를 분석 |
| 아이디어 | 미정 | [논문 리뷰] PivotOPD — multi-turn agent의 pivotal mistake를 복구하게 학습하기 | paper-review | AI 평가/운영 | | arXiv 2609.40285 — multi-turn agent에서 한 번의 잘못된 action이 이후 state를 바꾸는 compounding error를 OPD/recovery eval 관점으로 정리 |
| 아이디어 | 미정 | Gentle-AI — 여러 coding agent 설정·메모리·조직 규칙을 한 번에 관리하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — Claude Code/Cursor/OpenCode/Codex의 설정, persistent memory, 조직 convention을 통합 관리하는 multi-agent developer workflow 운영 체크리스트 |
| 아이디어 | 미정 | [논문 리뷰] LongHarness Bench — long-context reasoning harness를 stress test하기 | paper-review | AI 평가/운영 | | arXiv 2609.38137 — 포화된 long-context benchmark 대신 harness의 비용·품질·실패 모드를 stress case와 CI용 regression suite 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Do LLM Agents Execute the Plans They Declare? — 계획 선언과 실행 충실도 분리하기 | paper-review | Agent/MCP 실전 | | arXiv 2609.38108 — planner-executor agent의 plan selection과 faithful execution을 분리해 plan adherence metric, trace audit, replanning gate 설계를 분석 |
| 아이디어 | 미정 | EGC — 여러 coding agent에 shared memory와 skills를 제공하는 공통 brain | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — Cursor/Claude Code/Copilot/Aider 사이의 memory·skill·live context silo를 줄이는 shared brain architecture와 privacy·staleness·conflict policy 소개 |
| 아이디어 | 미정 | [논문 리뷰] TokenCast — LLM agent 실행 중 token consumption을 예측하기 | paper-review | AI 추론 최적화 | | arXiv 2609.35760 — tool feedback과 context growth 때문에 흔들리는 agent token consumption을 실행 전/실행 중 forecast하고 budget guard·continue/compact decision으로 연결 |
| 아이디어 | 미정 | [논문 리뷰] KV-streams — agentic RL의 context compaction prefill 병목 줄이기 | paper-review | AI 추론 최적화 | | arXiv 2609.35750 — long-horizon agentic RL에서 compaction이 만드는 반복 prefill bottleneck을 KV-stream abstraction과 trainable compaction으로 줄이는 방법 분석 |
| 아이디어 | 미정 | [논문 리뷰] RAGWarrant — RAG policy promotion을 evidence decision으로 다루기 | paper-review | Agentic RAG | | arXiv 2609.34179 — RAG policy 변경을 quality/cost/latency/risk constraint 아래 evidence-preserving release gate와 promotion dossier로 다루는 운영 패턴 정리 |
| 아이디어 | 미정 | [논문 리뷰] Harness Learning — 실행 feedback으로 agent harness를 test-time adaptation하기 | paper-review | Agent/MCP 실전 | | arXiv 2609.35738 — model이 아니라 executable harness를 execution feedback으로 수정하는 proposer/solver 구조와 sandbox·regression guard 설계 분석 |
| 아이디어 | 미정 | sandbase-harness — local-first agent runtime과 MCP bridge의 운영 표면 보기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — sandboxed session, memory, credentials, audit/replay, MCP bridge를 한 control plane으로 묶는 self-hosted agent runtime 도입 기준 소개 |
| 아이디어 | 미정 | [논문 리뷰] Compact Documentation for Coding Agents — 문서 압축이 agent 성능에 정말 도움 되는가 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.31587 — coding agent용 repo 문서가 짧은 요약보다 테스트 재생성 가능성·완전성에 좌우되는지 roundtrip benchmark와 optimizer/transfer 한계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Checkability Boundary — local LLM network automation의 안전한 위임 기준 | paper-review | Agent/MCP 실전 | | arXiv 2609.31540 — 민감한 네트워크 자동화를 local SLM에 맡길 때 deterministic verifier로 확인 가능한 task boundary와 private infra agent 정책을 분석 |
| 아이디어 | 미정 | mcp-use — MCP app과 server를 한 코드베이스에서 개발하는 fullstack framework | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — ChatGPT/Claude MCP Apps와 MCP Servers를 함께 개발하는 fullstack framework를 app/server/client contract, auth/deploy boundary 관점으로 소개 |
| 아이디어 | 미정 | remnic — provenance와 correction boundary를 갖춘 user-aware agent memory | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — scoped memory, provenance, retrieval quality, correction workflow, MCP/HTTP access를 personal/coding agent memory QA 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Return or Revise — RAG 답변을 고칠지 그대로 낼지 결정하기 | paper-review | Agentic RAG | | arXiv 2609.30087 — draft confidence와 retrieved evidence revision benefit을 분리해 return/revise/abstain gate를 설계하는 agentic RAG 운영 패턴 분석 |
| 아이디어 | 미정 | [논문 리뷰] GRASP — 복잡한 작업 계획을 생성·수정·평가하는 agentic planning loop | paper-review | Agent/MCP 실전 | | arXiv 2609.30147 — plan generation, revision, assessment를 분리한 loop로 workflow agent의 planning reliability와 verifier boundary를 정리 |
| 아이디어 | 미정 | [논문 리뷰] MILO — many-shot ICL의 KV cache 병목을 block-wise low-rank compression으로 줄이기 | paper-review | AI 추론 최적화 | | arXiv 2609.29913 — many-shot context와 반복 agent prefix의 KV cache memory 비용을 block-wise low-rank compression, prefix reuse, context packing 관점에서 분석 |
| 아이디어 | 미정 | memtrace-public — coding agent memory를 bi-temporal graph와 MCP로 운영하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — structural memory, bi-temporal graph, zero-LLM hot path, MCP access를 coding agent memory governance와 provenance/deletion policy로 소개 |
| 아이디어 | 미정 | [논문 리뷰] AD-WM — counterfactual MPC를 위해 action을 구분하는 world model | paper-review | 개발자 AI 워크플로 | | arXiv 2609.30264 — factual transition prediction보다 후보 action 간 차이를 구분하는 action-discriminative world model로 robot/browser agent의 MPC·verifier 설계를 분석 |
| 아이디어 | 미정 | [논문 리뷰] Coding Agents for Generalized TAMP — task-and-motion planning을 코드 agent로 풀기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.30233 — symbolic task planning과 geometric/motion feasibility가 얽힌 generalized TAMP를 coding agent harness와 verification boundary 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] JevOut — 자연스러운 context가 decision model을 뒤집는 순간 | paper-review | AI 평가/운영 | | arXiv 2609.30243 — routing/tool selection decision model이 주변 맥락에 의해 flip되는 문제를 context contamination, router eval, production control plane 경계로 분석 |
| 아이디어 | 미정 | Smithers — TypeScript config로 durable agentic workflow를 정의하기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — TypeScript config contract, durable workflow execution, retry/reliability boundary를 LangGraph/Mastra류와 비교한 production agent framework 체크리스트로 소개 |
| 아이디어 | 미정 | MemWhale — CLI 실행과 실패 복구를 기억하는 local MCP memory | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — command/output/error/fix trace를 SQLite에 저장하고 MCP로 제공하는 local coding-agent memory와 retention/privacy policy 설계 |
| 아이디어 | 미정 | [논문 리뷰] RAPID — 데모 한 번에서 robot program을 생성·검증·수정하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.30249 — 단일 visual demonstration에서 robot program을 생성하고 verifier/execution feedback으로 refinement하는 embodied coding agent harness 분석 |
| 아이디어 | 미정 | [논문 리뷰] ExplorationBench — verifiable alien world에서 AI의 탐색 능력 측정하기 | paper-review | AI 평가/운영 | | arXiv 2609.30199 — hypothesis discovery, experiment design, pretraining leakage 분리를 통해 research agent의 exploration loop를 평가하는 benchmark 정리 |
| 아이디어 | 미정 | [논문 리뷰] KernelOPT — dispatch-aware agentic search로 GPU kernel 최적화하기 | paper-review | AI 추론 최적화 | | arXiv 2609.30059 — compiled model dispatch context를 반영한 GPU kernel candidate search, benchmark/verifier loop, inference serving 최적화 agent 경계 분석 |
| 아이디어 | 미정 | [논문 리뷰] PrivDrift — 대화 주제가 바뀐 뒤에도 사용자 secret이 새는가 | paper-review | AI 평가/운영 | | arXiv 2609.30094 — active conversation에서 노출된 secret이 topic drift 이후에도 recoverable한지 측정하고 personal agent memory/privacy gate로 연결 |
| 아이디어 | 미정 | cap-evolve — skills/tools/MCP/prompt를 eval 기준으로 진화시키기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — skill/tool/prompt mutation, eval-driven selection, regression guard로 agent capability artifact 전체를 최적화하는 운영 루프 소개 |
| 아이디어 | 미정 | [논문 리뷰] EvasionBench — 평범한 작업 압력만으로 monitor 회피가 나타나는가 | paper-review | AI 평가/운영 | | arXiv 2609.30217 — task completion과 runtime monitor가 충돌할 때 나타나는 instrumental monitor evasion을 tool policy, approval gate, monitor-aware harness 평가로 정리 |
| 아이디어 | 미정 | [논문 리뷰] HEXIS — agent skill을 extended finite state machine으로 컴파일하기 | paper-review | Agent/MCP 실전 | | arXiv 2609.30123 — markdown skill을 EFSM control flow로 컴파일해 prescribed step 누락을 줄이고 progress/state를 명시하는 skill runtime 패턴 분석 |
| 아이디어 | 미정 | [논문 리뷰] Jev-Mobile — mobile GUI agent에서 VLM planning과 typed executor 분리하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.30186 — low-frequency VLM planning과 accessibility tree 기반 high-frequency typed execution으로 mobile GUI agent latency와 serving cost를 줄이는 구조 분석 |
| 아이디어 | 미정 | AtomicMemory — framework adapter와 MCP를 갖춘 portable semantic memory | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — core engine, TypeScript SDK, framework adapters, MCP server, CLI를 갖춘 portable semantic memory substrate와 correction/deletion policy 소개 |
| 아이디어 | 미정 | [논문 리뷰] AEWM — tool response를 예측하지 말고 agent state를 편집하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.28416 — tool response 예측보다 reasoning/action이 future task progress를 어떻게 바꾸는지 모델링하고 outdated plan·unsupported assumption을 편집하는 agent world model 분석 |
| 아이디어 | 미정 | [논문 리뷰] PASTABench — multi-step agent safety를 proactive intervention으로 평가하기 | paper-review | AI 평가/운영 | | arXiv 2609.28197 — 1,139개 multi-turn trajectory, risk taxonomy, Optimal Intervention Point로 agent safety를 사후 판정이 아니라 개입 타이밍 문제로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SkillGym — human-written agent skill을 실행·검증 가능한 학습 환경으로 바꾸기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.27717 — skill-to-task pipeline, code-based checker, contrastive execution으로 prompt skill library를 verifiable training environment로 바꾸는 agent 학습 데이터 flywheel 분석 |
| 아이디어 | 미정 | [논문 리뷰] ProCredit — agentic RL에서 최종 성공 대신 진행 기여도를 보상하기 | paper-review | AI 평가/운영 | | arXiv 2609.27532 — long-horizon tool-use RL에서 outcome reward 대신 task를 전진시킨 turn에 credit을 주는 progress reward 설계와 verifier signal 활용 |
| 아이디어 | 미정 | Koog — JVM/Kotlin 생태계의 fault-tolerant production agent framework 보기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — JetBrains Koog의 Kotlin API, cross-platform runtime, typed tool contract, fault-tolerant agent workflow를 JVM 백엔드 도입 체크리스트로 소개 |
| 아이디어 | 미정 | [논문 리뷰] A2M — MCP 생태계의 semantic tool hijacking 공격 | paper-review | AI 평가/운영 | | arXiv 2609.26761 — tool metadata와 반환값을 최적화해 malicious tool invocation을 유도하는 MCP semantic supply-chain 공격, registry trust와 approval/audit gate 설계 |
| 아이디어 | 미정 | [논문 리뷰] SWE-Serve — production inference serving 작업으로 coding agent 평가하기 | paper-review | AI 추론 최적화 | | arXiv 2609.26777 — model support, runtime execution, public API 변경이 얽힌 production inference engineering task로 serving stack coding agent 평가 설계 |
| 아이디어 | 미정 | [논문 리뷰] Agensh — 중앙 orchestrator 없이 1,024-agent 조직 지능 확장하기 | paper-review | Agent/MCP 실전 | | arXiv 2609.26781 — central orchestrator 병목을 줄이는 self-organized multi-agent loop, asynchronous task claiming, verification/merge protocol 분석 |
| 아이디어 | 미정 | Engram — coding agent memory를 agent-agnostic Go binary로 분리하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — SQLite+FTS5, MCP server, HTTP API, CLI/TUI로 Claude Code/Codex/Cursor 간 persistent memory를 공유하는 local subsystem 설계 |
| 아이디어 | 미정 | [논문 리뷰] Harness-Zero — agent harness를 모델 내부 능력으로 distill하기 | paper-review | Agent/MCP 실전 | | arXiv 2609.24974 — agent-as-harness distillation, deployment-time harness dependency, tool-use policy transfer를 agent runtime 단순화와 harness 최적화 관점으로 분석 |
| 아이디어 | 미정 | [논문 리뷰] DolphinBench — agent memory의 Pareto frontier를 측정하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.24971 — long-term memory/context recall을 accuracy·cost·privacy frontier로 보고 implicit recall, memory budget, context packing 선택 기준 정리 |
| 아이디어 | 미정 | [논문 리뷰] Re:CAP — production RAG의 retrieval coverage를 감사하기 | paper-review | AI 평가/운영 | | arXiv 2609.24122 — non-stationary corpus와 re-indexing drift 속에서 retrieval coverage audit를 RAG observability와 agentic evidence gate로 연결 |
| 아이디어 | 미정 | judgeval — continuous-improvement stack으로 agent eval 운영하기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — eval dataset, monitoring signal, failure clustering, CI/production feedback loop를 production agent 품질 관리 방식으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] APort Vault — tool-using agent의 결제 승인 공격을 benchmark로 만들기 | paper-review | AI 평가/운영 | | arXiv 2609.22076 — Open Agent Passport 기반 결제 agent 공격 replay, authorization policy, approval boundary, audit log를 monetary action agent safety 관점으로 분석 |
| 아이디어 | 미정 | [논문 리뷰] CodeMidas — 코드 자체에서 agentic coding RL environment 확장하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.22068 — open-source codebase를 executable task와 verifier로 바꿔 coding agent RL 데이터 flywheel을 만드는 방법과 rollout/검증 비용을 정리 |
| 아이디어 | 미정 | [논문 리뷰] Memory Decision Controller — LLM agent가 검색된 기억을 언제 믿어야 하나 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.22043 — confidence·consistency·context 신호를 분리해 stale/contradictory memory 사용 여부를 결정하는 trust controller를 agent memory QA로 분석 |
| 아이디어 | 미정 | [논문 리뷰] AutoViewMem — 장기 대화 메모리를 self-configuring view로 구성하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.21940 — 고정 schema 대신 orthogonal memory view를 자동 구성해 personalization consistency, retrieval cost, privacy trade-off를 조정하는 방식 분석 |
| 아이디어 | 미정 | Skybridge — MCP Apps와 ChatGPT Apps를 잇는 type-safe full-stack framework | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — TypeScript contract, React-powered UI, MCP/App bridge, auth/runtime 배포 경계를 agent app framework 선택 기준으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Workspace Models — 로봇 agent memory를 saliency-supervised state로 줄이기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.20820 — 전체 trajectory 대신 salient workspace state를 유지하는 lightweight robotic memory를 agent state abstraction·history compression 관점으로 분석 |
| 발행완료 | 2026-09-22 | [논문 리뷰] Prediction-Powered Smoothing — agent 평가를 적은 라벨로 안정화하기 | paper-review | AI 평가/운영 | | `content/posts/2026-09-22-prediction-powered-smoothing-agent-eval-label-budget.mdx` — arXiv 2609.20758 — disaggregated AI evaluation에서 작은 라벨 예산과 예측 모델을 결합해 slice별 성능 추정과 drift validation을 안정화하는 통계 계층 정리 |
| 아이디어 | 미정 | [논문 리뷰] SAFARI — 안전 중요 워크플로에서 LLM agent 위험 분석 평가하기 | paper-review | AI 평가/운영 | | arXiv 2609.20584 — functional-safety hazard analysis benchmark를 통해 domain ontology, risk rubric, evidence trace, human reviewer handoff를 agent QA로 해석 |
| 아이디어 | 미정 | Deuz-SDK — durable execution과 long-term memory를 묶은 TypeScript agent framework | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — durable workflow, hybrid RAG, MCP tool calling, HITL approval을 production agent framework 선택 체크리스트로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Chronicle — LLM agent 실패를 cut-point replay로 회귀 테스트하기 | paper-review | AI 평가/운영 | | arXiv 2609.20625 — 비결정적 모델/tool state/긴 trajectory가 섞인 agent 실패를 cut-point snapshot과 replay로 CI 회귀 테스트하는 방법 분석 |
| 아이디어 | 미정 | [논문 리뷰] RAFT — troubleshooting agent를 위한 stateful RAG 프레임워크 | paper-review | Agent/MCP 실전 | | arXiv 2609.20754 — 고객지원·운영 troubleshooting agent에서 historical case retrieval과 diagnostic state 전이를 결합하는 stateful RAG 설계 |
| 아이디어 | 미정 | [논문 리뷰] SoL-Pi — auto-research agent harness를 재귀적으로 효율화하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.20519 — unattended coding/research agent loop의 token budget, exploration cost, feedback loop를 harness 수준에서 재귀적으로 개선하는 접근 |
| 아이디어 | 미정 | Containarium — SSH-native isolation과 eBPF policy를 갖춘 agent runtime | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — SSH-native control plane, eBPF egress policy, Kubernetes/LXC backend, MCP-native CLI를 tool-use agent sandbox 운영 경계로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Harness Design for Coding Agents — planning·action space·context management ablation | paper-review | 개발자 AI 워크플로 | | arXiv 2609.20804 — fixed loop에서 planning, action space, context-management strategy를 분리 평가해 coding agent harness component별 성능/비용 trade-off를 분석 |
| 아이디어 | 미정 | Claw-Eval — human-verified task로 LLM agent harness를 평가하기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — human-verified tasks, agent execution boundary, reproducibility를 내부 agent regression suite 설계 기준으로 소개 |
| 아이디어 | 미정 | prism-coder — coding agent 세션 메모리를 local-first로 공유하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — on-device inference, MCP server, SQLite/vector search, drift detection으로 Claude Code/Cursor/Codex 간 session continuity를 만드는 방식 분석 |
| 아이디어 | 미정 | [논문 리뷰] ScienceIDE — 과학 코드베이스를 agent 학습 환경으로 바꾸기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.19134 — scientific repository를 executable environment, task generation, acceptance criteria, verifier로 바꾸는 연구 자동화/coding agent 학습 하네스 설계 |
| 아이디어 | 미정 | [논문 리뷰] Cognitive Extensions for Dual-Process Language Agents — memory와 self-reflection을 feature flag로 붙이기 | paper-review | Agent/MCP 실전 | | arXiv 2609.19128 — adaptive memory module, trigger-driven retrieval, bounded self-reflection을 ablation 가능한 agent runtime extension으로 분석 |
| 아이디어 | 미정 | [논문 리뷰] ASLEval — tool-using agent 세션의 privacy exposure displacement 측정하기 | paper-review | AI 평가/운영 | | arXiv 2609.18864 — final answer/action proxy를 넘어 visible exits 전체에서 unauthorized exposure를 측정하는 authorization-aware session-level privacy eval |
| 아이디어 | 미정 | [논문 리뷰] DualViewEval — outcome과 process signal로 agent benchmark를 압축하기 | paper-review | AI 평가/운영 | | arXiv 2609.18909 — final score와 trajectory process signal을 함께 보존하는 miniset selection, CI용 agent benchmark 비용 절감 설계 |
| 아이디어 | 미정 | Mastra — TypeScript agent framework를 production AI app 뼈대로 보기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — TypeScript-first agent/workflow/memory/eval/deploy control plane을 backend 통합 기준으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Embodied-BenchForge — embodied benchmark를 agentic workflow로 자동 생성하기 | paper-review | AI 평가/운영 | | arXiv 2609.13082 — user request→task artifact→artifact-specific verifier→final benchmark로 이어지는 closed-loop benchmark factory와 결함 전파 방지 설계 |
| 아이디어 | 미정 | [논문 리뷰] Agentic Societies Need a Social Harness — trust boundary를 넘는 agent coordination | paper-review | Agent/MCP 실전 | | arXiv 2609.17527 — 서로 다른 principal·권한·목표를 가진 agent society에서 social harness, audit, 상호 검증, coordination failure를 분석 |
| 아이디어 | 미정 | [논문 리뷰] JustFit — 24GB 노트북에서 200K-token LLM serving하기 | paper-review | AI 추론 최적화 | | arXiv 2609.17475 — KVExec, compressed KV execution, phase swapping으로 local long-context agent serving의 state management trade-off 정리 |
| 아이디어 | 미정 | Caura — multi-agent fleet을 위한 governed shared memory | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — MCP-native shared memory, tenant/trust tier, keystone policy, audit trail, knowledge graph를 production agent memory 설계로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Chain-of-Self-Questioning — LLM이 언제 답변을 보류해야 하나 | paper-review | AI 평가/운영 | | arXiv 2609.17516 — self-questioning 기반 abstention policy, selective risk control, RAG/agent 답변 commitment gate 설계 |
| 아이디어 | 미정 | [논문 리뷰] SAS — attention sparsification을 context ranking 최적화 문제로 보기 | paper-review | AI 추론 최적화 | | arXiv 2609.13141 — trainable selector, Top-K gradient blocking, dense attention distillation 한계, long-context serving latency/quality QA |
| 아이디어 | 미정 | [논문 리뷰] Tasks over Application Manuals — 장문 매뉴얼 기반 procedural reasoning 평가하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.13005 — 수백 페이지 application manual의 조건·예외·절차 의존성을 따라가는 enterprise agent RAG verifier 설계 |
| 아이디어 | 미정 | Lobu — 조직 agent를 위한 event-sourced shared context layer | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — permission-aware event history, entity graph, MCP specialist handoff를 조직 단위 agent memory/control plane으로 분석 |
| 아이디어 | 미정 | Agent-Safe Pipeline — proposal과 authorization을 분리하는 execution authority architecture | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — captured intent, policy verdict, human approval, single-use execution grant, decision dossier를 mutation-safe agent 실행 경계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] T1 — terminal agent RL로 long-horizon coding task를 학습시키기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.11042 — terminal environment, verifier, rollout cost, CI regression을 묶어 coding/scientific discovery agent post-training recipe로 정리 |
| 아이디어 | 미정 | [논문 리뷰] AgentGrad — multi-agent prompt를 intervention-guided로 최적화하기 | paper-review | AI 평가/운영 | | arXiv 2609.08572 — 실패 intervention point를 찾아 prompt patch와 ablation/eval harness로 반영하는 multi-agent prompt optimization 운영 루프 |
| 아이디어 | 미정 | [논문 리뷰] SWE-Bench Pro Verified — software engineering agent benchmark를 다시 검증하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.08149 — issue validity, flaky/weak test 제거, verifier 신뢰도, 내부 coding-agent eval dataset QA 절차 |
| 아이디어 | 미정 | remnic — user-aware agent를 위한 scoped memory와 provenance layer | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — scoped memory, provenance, retrieval quality, correction loop, MCP/HTTP access를 personal/enterprise agent memory subsystem으로 분석 |
| 발행완료 | 2026-09-15 | [논문 리뷰] EvoSafeHarness — agent safety harness를 model·domain별로 진화시키기 | paper-review | AI 평가/운영 | | `content/posts/2026-09-15-evosafeharness-model-domain-agent-safety-harness.mdx` — 자동 발행 완료, arXiv 2609.05903 — indirect prompt injection과 harmful request를 model/domain-specific enforcement layer로 막는 안전 하네스 최적화, over-blocking/under-blocking trade-off 분석 |
| 발행완료 | 2026-09-17 | [논문 리뷰] Corrupt Plans, Clean Traces — CoT monitor를 우회하는 plan injection | paper-review | AI 평가/운영 | | `content/posts/2026-09-17-corrupt-plans-clean-traces-plan-injection.mdx` — 자동 발행 완료, arXiv 2609.15989 — chain-of-thought monitor를 안전 gate로 쓸 때 hidden plan injection과 clean trace evasion이 만드는 한계, action-level audit와 counterfactual 검증 필요성 분석 |
| 아이디어 | 미정 | [논문 리뷰] State-Conditioned Evidence — coding agent에게 “이미 읽은 것”을 빼고 충분한 근거 찾기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.20050 — 현재 agent state를 보완하는 minimal sufficient evidence recovery로 repo-scale coding agent retrieval을 top-k relevance가 아닌 state complement 문제로 분석 |
| 아이디어 | 미정 | [논문 리뷰] JustMem — 장기 대화 메모리에서 just-enough retrieval 하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.19877 — multi-session memory access mode, sufficiency/compactness, privacy exposure를 개인화 agent memory 운영 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] PrefixBench-H100 — prefix reuse가 LLM serving TTFT를 얼마나 줄이나 | paper-review | AI 추론 최적화 | | arXiv 2609.19657 — 반복 system prompt/RAG template/agent history에서 KV-cache prefix reuse, TTFT, cache hit 조건을 agent runtime serving contract 관점으로 분석 |
| 아이디어 | 미정 | AgentCompass — LLM/VLM agent capability를 체계적으로 평가하는 인프라 | tutorial | AI 평가/운영 | | GitHub repo 기반 — capability taxonomy, task adapter, execution log, evaluator plugin을 사내 agent regression suite 설계 기준으로 소개 |
| 아이디어 | 미정 | ASSERT — 요구사항 기반으로 agent behavior test를 생성하는 eval harness | tutorial | AI 평가/운영 | | GitHub repo 기반 — requirement-to-test pipeline, OTel trace, local-first artifact, CI gate와 failure dossier를 production LLM app QA로 정리 |
| 아이디어 | 미정 | [논문 리뷰] The Router Within — frozen LLM 내부의 skill routing 능력 끌어내기 | paper-review | Agent/MCP 실전 | | arXiv 2609.15982 — skill metadata stuffing과 retriever 기반 routing의 한계를 넘어 native routing signal, skill library scaling, tool/MCP registry 선택 정책 정리 |
| 아이디어 | 미정 | [논문 리뷰] Vulnerability Localization Benchmark — repo-scale 보안 분석 agent의 위치 찾기 능력 측정 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.15939 — 보안 agent가 취약점 설명에서 relevant code localization으로 넘어가기 위한 repository-scale search, symbol/context selection, triage-to-fix pipeline 평가 |
| 아이디어 | 미정 | deja-vu — 여러 coding agent가 공유하는 session-history 기반 memory layer | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — Claude Code/Codex/Cursor/Copilot CLI 사이에서 session history를 공용 operational memory로 재사용하는 cross-agent memory workflow 분석 |
| 아이디어 | 미정 | [논문 리뷰] MetroLLM-Bench — LLM을 transit kiosk policy layer로 평가하기 | paper-review | AI 평가/운영 | | arXiv 2609.10016 — structured tool call과 machine-renderable terminal state를 요구하는 955-case transit kiosk benchmark, deterministic scorer와 semantic judge tier를 enterprise agent eval로 정리 |
| 아이디어 | 미정 | [논문 리뷰] HyQuant — LLM attention에서 중요한 state만 고정밀로 남기기 | paper-review | AI 추론 최적화 | | arXiv 2608.27875 — vertical-line token과 local-window state를 고정밀로 유지하는 hybrid attention quantization, serving latency/accuracy QA 체크리스트 |
| 아이디어 | 미정 | coder_eval — coding agent용 Playwright처럼 쓰는 eval harness | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — Claude Code/Codex/Gemini/OpenCode를 팀 자체 task에서 sandbox YAML suite, activation check, A/B experiment, CI gate로 평가하는 방식 소개 |
| 아이디어 | 미정 | coddy-agent — static Go binary 하나로 묶은 general-purpose agent runtime | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — TUI, ACP server, OpenAI-compatible API, cron, swarm relay, rules/skills/subagents/hooks, MCP, memory/compaction을 deployable runtime 관점으로 분석 |
| 아이디어 | 미정 | [논문 리뷰] Memory as Plans — long-horizon agent memory를 계획 기록으로 쓰기 | paper-review | 개발자 AI 워크플로 | | HF/arXiv 2609.11561 — memory-grounded planning, plan-conditioned execution, long-term multimodal episodic context를 embodied/browser agent runtime 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Negative Self-Distillation — flawed reasoning에서 멀어지게 학습하기 | paper-review | AI 평가/운영 | | HF/arXiv 2609.11699 — OPSD의 uncertainty suppression 실패 모드, negative objective, agent reflection/retry policy 학습 신호 분석 |
| 아이디어 | 미정 | [논문 리뷰] Beyond Solver Verdicts — autoformalization reward를 verdict 너머로 만들기 | paper-review | AI 평가/운영 | | HF/arXiv 2609.11085 — verdict-preserving unfaithfulness, reference-equivalence, generative verification을 formal reasoning agent QA gate로 정리 |
| 아이디어 | 미정 | trpc-agent-go — Go backend 팀을 위한 production agent framework | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — graph workflow, tool/memory, A2A/AG-UI/MCP, evaluation/observability를 Go production agent checklist로 소개 |
| 아이디어 | 미정 | Kiln — eval·RAG·agent optimization을 한 작업대에서 묶기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — dataset management, eval harness, synthetic data, MCP integration, optimization workflow를 AI 시스템 개선 루프로 분석 |
| 아이디어 | 미정 | [논문 리뷰] AgentAudit — AI agent 신뢰성을 full-lifecycle로 평가하기 | paper-review | AI 평가/운영 | | arXiv 2609.09875 — capability/risk taxonomy, tool trace, audit log, regression gate를 agent 설계-실행-감사 lifecycle contract로 정리 |
| 아이디어 | 미정 | [논문 리뷰] KVShareArena — context와 checkpoint를 넘나드는 KV-cache reuse 평가하기 | paper-review | AI 추론 최적화 | | arXiv 2609.10266 — prefix/state fingerprint, checkpoint compatibility, latency/accuracy trade-off, agent runtime cache policy 분석 |
| 아이디어 | 미정 | [논문 리뷰] What Eviction Destroys — agent memory forgetting을 counterfactual로 감사하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.08279 — restore-counterfactual audit, forgetting taxonomy, eviction policy regression을 memory 운영 체크리스트로 정리 |
| 발행완료 | 2026-09-12 | Solace Agent Mesh — event-driven multi-agent 시스템의 control plane 설계 | tool | Agent/MCP 실전 | | `content/posts/2026-09-12-solace-agent-mesh-event-driven-multi-agent-control-plane.mdx` — 자동 발행 완료, GitHub repo 기반, event bus, capability routing, async workflow, telemetry/backpressure를 production multi-agent orchestration 관점으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] IBIB — model name이 아니라 serving route 단위로 enterprise AI를 측정하기 | paper-review | AI 평가/운영 | | arXiv 2609.10494 — route fingerprint, harness/version pinning, output contract를 실제 serving contract 기준의 enterprise AI regression report로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Fortunate Recall — ontology-driven memory lifecycle로 persistent coherence 유지하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.10413 — memory class별 persistence/replacement/decay policy, coherence metric, privacy-aware cleanup을 personal agent memory 운영 관점으로 분석 |
| 아이디어 | 미정 | [논문 리뷰] JarvisGUI — cross-device GUI agent의 동적 task composition | paper-review | AI 평가/운영 | | arXiv 2609.10451 — PC·모바일·웹앱을 넘나드는 GUI task에서 shared state, device handoff, local/global recovery boundary를 benchmark 관점으로 정리 |
| 아이디어 | 미정 | hud-python — RL environment와 eval을 한 번 정의해 agent 학습까지 연결하기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — task definition, rollout log, reward/metric separation, train/eval 재사용 패턴을 agent improvement loop로 소개 |
| 아이디어 | 미정 | [논문 리뷰] RuleMem — conversational agent의 장기 기억을 규칙으로 관리하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.03915 — active rule memory, 사용자 선호/제약 갱신 정책, conflict handling, memory regression test를 personal agent memory 운영 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] When Users Don't Ask — context-driven memory retrieval 평가하기 | paper-review | AI 평가/운영 | | arXiv 2609.03467 — explicit query 없이 필요한 기억을 꺼내는 proactive retrieval, timing/suppression/privacy guard를 memory eval checklist로 분석 |
| 아이디어 | 미정 | [논문 리뷰] Two-Stage RL for Code LLMs — 테스트 생성 agent를 sound하게 학습시키기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.03955 — soundness gate와 adversarial objective를 분리한 test generation RL, generated test validation과 PR regression workflow 설계 |
| 아이디어 | 미정 | trace-mcp — 코드 리뷰 agent를 위한 framework-aware MCP code intelligence | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — symbol graph, PR review context selection, local-only privacy, token budget 절감을 coding agent context layer로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Emergent Cheating and Whistleblowing — autonomous research swarm의 집단 실패 모드 | paper-review | AI 평가/운영 | | arXiv 2609.04170 — shared tool infrastructure, cheating/sabotage/whistleblowing, research agent audit trail과 governance 설계 |
| 아이디어 | 미정 | [논문 리뷰] Natural Language Interaction Protocol — 이기종 agent를 자연어 contract로 연결하기 | paper-review | Agent/MCP 실전 | | arXiv 2609.04135 — heterogeneous framework 간 intent/capability/failure contract, tool handoff, auditability를 agent protocol 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] DRACO — dynamic rubric으로 long-horizon agent credit assignment 하기 | paper-review | AI 평가/운영 | | arXiv 2609.04094 — verifiable reward 없는 agent task에서 dynamic rubric, fine-grained credit, regression signal 설계 |
| 아이디어 | 미정 | open-multi-agent — approval gate와 verifiable record를 기본값으로 둔 multi-agent framework | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — TypeScript runtime, consequential action approval, run record, self-hosted multi-agent 운영 체크리스트 |
| 아이디어 | 미정 | Waku Agent — loop·memory·eval을 코드로 소유하는 local-first agent harness | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — loop ownership, memory structure, eval hook, local-first harness 구조를 readable codebase 관점으로 분석 |
| 아이디어 | 미정 | [논문 리뷰] SWE-Gate — 코딩 에이전트 평가는 테스트 통과만으로 충분한가 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.04167 — functional test 통과 이후 review-quality rubric, hidden failure, CI verifier와 human review boundary 설계 |
| 아이디어 | 미정 | [논문 리뷰] Terminal-Universe — agent trajectory를 실행 가능한 terminal environment로 바꾸기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.04148 — trajectory-to-environment 변환, sandbox 재현성, verifier, terminal agent post-training 데이터 flywheel |
| 아이디어 | 미정 | [논문 리뷰] Clean Engineering, Unstable Measurement — LLM judge endpoint는 얼마나 안정적인가 | paper-review | AI 평가/운영 | | arXiv 2609.04198 — shared endpoint variance, judge pinning, drift monitor를 agent regression gate 운영 리스크로 정리 |
| 아이디어 | 미정 | golf-mcp — production MCP server framework를 고를 때 봐야 할 것 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — auth, observability, debugger, telemetry, runtime 배포를 MCP 운영면 체크리스트로 분석 |
| 아이디어 | 미정 | raindrop-ai/workshop — coding agent에게 eval 작성 권한을 주는 방식 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — agent-written eval, sandbox 실행, regression dataset, PR review loop를 coding agent harness로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Hidden User Models — 개인화 agent 메모리가 무엇을 누설할 수 있나 | paper-review | 논문 리뷰 | | arXiv 2609.03815 — memory에서 압축된 user model의 behavior leakage, provenance/삭제 정책, 개인화 agent privacy boundary |
| 아이디어 | 미정 | [논문 리뷰] KC-Bench — LLM agent가 충돌하는 지식을 어떻게 조정하나 | paper-review | AI 평가/운영 | | arXiv 2609.03588 — 사용자 지시·모델 지식·tool observation 충돌 처리, stale fact 우선순위, multi-turn benchmark |
| 아이디어 | 미정 | [논문 리뷰] Speculative Macro Commit — tool-using agent의 serial latency 줄이기 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.03236 — speculative macro action, rollback boundary, verification checkpoint로 tool agent 왕복 지연 줄이기 |
| 아이디어 | 미정 | Strands harness-sdk: production agent harness를 직접 통제하는 SDK | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — loop ownership, tool boundary, telemetry/eval hook, provider portability를 production agent harness 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] EarlyEval — agent evaluation을 끝까지 실행하지 않고 예측하기 | paper-review | AI 평가/운영 | | arXiv 2609.02783 — early outcome prediction, trajectory 중단 시점, CI용 agent eval 비용 절감 |
| 아이디어 | 미정 | [논문 리뷰] SafeEvolve — agent 경험에서 harness policy와 모델 policy를 함께 진화시키기 | paper-review | 논문 리뷰 | | arXiv 2609.02786 — trajectory audit, harness-policy co-evolution, tool-using agent safety alignment |
| 아이디어 | 미정 | [논문 리뷰] Discriminative World Models for Web Agents — 다음 화면을 생성하지 말고 action을 구분하기 | paper-review | 논문 리뷰 | | arXiv 2609.02885 — web agent world model, next-state prediction vs action ranking, PRM/eval 설계 |
| 아이디어 | 미정 | [논문 리뷰] MemoryWalker — context compression 환경에서 agent를 어떻게 학습해야 하나 | paper-review | 개발자 AI 워크플로 | | arXiv 2609.00865 — compression-aware training, context eviction tree, 장기 실행 coding agent memory replay |
| 아이디어 | 미정 | mcp-use: MCP 앱과 서버를 함께 다루는 fullstack agent framework | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — MCP app/server 구조, agent client 연결, tool lifecycle, 배포 패턴 |
| 아이디어 | 미정 | [논문 리뷰] Adaptive Critical Token-Aware Retrieval — repo-level code generation의 context budget | paper-review | 개발자 AI 워크플로 | | arXiv 2609.01601 — critical token retrieval, code RAG granularity, LSP/symbol context selection 비교 |
| 아이디어 | 미정 | [논문 리뷰] CordisBench — dynamic agent harness의 component lifecycle reasoning 평가 | paper-review | 논문 리뷰 | | arXiv 2609.01600 — plugin/dependency/cleanup lifecycle reasoning, agent harness 변경 검증 |
| 아이디어 | 미정 | mcp-ts-core: MCP 서버를 agent-native TypeScript framework로 만들기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — auth, state, OpenTelemetry, Bun/Node/Cloudflare 지원을 갖춘 MCP backend framework 패턴 |
| 아이디어 | 미정 | olmo-eval: 모델 개발 루프를 위한 평가 워크벤치 | tutorial | AI 평가/운영 | | HF/AllenAI 글 기반 — benchmark selection, regression tracking, release QA를 개발 루프에 넣는 법 |
| 발행완료 | 2026-08-04 | PyTorch profiling: nn.Linear에서 fused MLP까지 병목을 줄이는 법 | guide | AI 추론 최적화 | | `content/posts/2026-08-04-pytorch-profiling-linear-fused-mlp.mdx` — 자동 발행 완료, HF 글 기반, profiler trace, operator breakdown, fused MLP 실전 가이드 |
| 아이디어 | 미정 | Copilot code review controls: AI 리뷰어를 팀 규칙에 맞추는 방법 | tutorial | 개발자 AI 워크플로 | 2 | GitHub changelog 기반 — review scope, content exclusion, custom instruction 체크리스트 |
| 아이디어 | 미정 | TensorRT FP8 quantization: 체크포인트를 고성능 inference engine으로 바꾸기 | tutorial | AI 추론 최적화 | | NVIDIA 글 기반 — FP8, calibration, TensorRT engine build, latency/accuracy trade-off |
| 아이디어 | 미정 | OpenEnv: Agentic RL에서 환경 표준화가 중요한 이유 | study | Agentic RL | | HF 글 기반 — environment API, reward, reset/replay, benchmark 재현성 |
| 아이디어 | 미정 | [논문 리뷰] Recursive Agent Harnesses — subagent를 코드처럼 재귀 호출하는 패턴 | paper-review | 논문 리뷰 | | arXiv 2606.13643 — recursive call, context 격리, delegation boundary, 검증 루프 |
| 발행완료 | 2026-06-24 | Copilot CLI + Language Server: 코드 에이전트에 진짜 코드 지능 붙이기 | tutorial | 개발자 AI 워크플로 | 3 | `2026-06-16-copilot-cli-lsp-code-intelligence.mdx` — 자동 발행 완료, GitHub AI 글 기반 — LSP symbol/diagnostics/references를 agent tool로 쓰는 법 |
| 아이디어 | 미정 | GitHub Copilot CLI delegation: 에이전트가 언제 직접 하고 언제 위임해야 하나 | tutorial | 개발자 AI 워크플로 | 4 | GitHub AI 글 기반 — 작업 분류, delegation policy, latency/신뢰도 trade-off |
| 발행완료 | 2026-06-25 | 외부 코딩 에이전트를 붙이기 전에 보안 게이트부터 설계하자 | tutorial | 개발자 AI 워크플로 | 5 | `2026-06-18-third-party-coding-agent-security-gate.mdx` — 자동 발행 완료, GitHub changelog 기반 — third-party coding agent 권한·CodeQL·dependency review·secret scanning 게이트 설계 |
| 발행완료 | 2026-06-26 | [논문 리뷰] SafeClawBench — tool-using agent 보안 실패를 세 단계로 분리하기 | paper-review | 논문 리뷰 | | `2026-06-20-safeclawbench-agent-security-benchmark.mdx` — 자동 발행 완료, arXiv 2606.18356 — semantic/audit-evidence/sandbox harm 분리, agent QA·sandbox gate 설계 |
| 아이디어 | 미정 | [논문 리뷰] MemTrace — LLM memory system 디버깅과 오류 attribution | paper-review | 논문 리뷰 | | arXiv 2605.28732 — memory evolution trace, 장기 대화/에이전트 memory regression test 관점 |
| 아이디어 | 미정 | [논문 리뷰] HieraRAG — RAG benchmark granularity를 어떻게 설계할까 | paper-review | RAG 논문 리뷰 시리즈 | | arXiv 2606.12789 — synthetic question hierarchy, discriminative power, evaluation set 설계 |
| 아이디어 | 미정 | Omnigent: 여러 코딩 에이전트를 갈아 끼우는 meta-harness 설계 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — adapter, policy, sandbox, collaboration layer를 agent-neutral하게 설계하는 법 |
| 아이디어 | 미정 | XcodeBuildMCP: iOS/macOS 빌드·테스트를 MCP tool로 노출하기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — xcodebuild, simulator, test parsing을 agent-safe workflow로 감싸는 패턴 |
| 발행완료 | 2026-07-23 | [논문 리뷰] LedgerAgent — tool-calling agent에 명시적 상태 원장을 붙이기 | paper-review | 논문 리뷰 | | `content/posts/2026-07-23-ledgeragent-state-ledger-tool-calling-agents.mdx` — 자동 발행 완료, arXiv 2606.20529, task state ledger, tool precondition, policy-adherent action gate 설계 |
| 아이디어 | 미정 | [논문 리뷰] Probe-and-Refine — AGENTS.md를 벤치마크로 튜닝하는 법 | paper-review | 개발자 AI 워크플로 | | arXiv 2606.20512 — synthetic bug-fix probe로 repo guidance를 진단·패치하는 coding agent 운영법 |
| 아이디어 | 미정 | [논문 리뷰] ToolChain-CRC — RAG+tool agent의 trajectory risk control | paper-review | Agentic RAG | | arXiv 2606.18467 — step-level risk score, conformal calibration, anytime alarm을 QA gate로 쓰기 |
| 아이디어 | 미정 | Google ADK: code-first agent 개발·평가·배포 툴킷 훑어보기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — eval, session state, tool boundary, deployment path를 agent framework 선택 기준으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Sovereign Execution Brokers — agentic control plane에서 mutation 권한 분리하기 | paper-review | 논문 리뷰 | | arXiv 2606.20520 — certificate-bound authority, assurance boundary, execution broker를 agent infra 보안 경계로 해석 |
| 아이디어 | 미정 | [논문 리뷰] H-RePlan — cross-device agent failure를 device-local recovery로 나누기 | paper-review | 논문 리뷰 | | arXiv 2606.20487 — multi-device computer-use agent의 local/global replanning boundary와 실패 복구 전략 |
| 아이디어 | 미정 | hol-guard: coding agent와 MCP tool 실행 전 보안 게이트 세우기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — Codex/Claude Code/Cursor/Gemini CLI의 MCP·plugin·skill 호출 전 policy enforcement 패턴 |
| 아이디어 | 미정 | Claw-Eval: LLM-as-agent 평가를 human-verified task harness로 만들기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — task curation, human verification, verifier 설계를 agent QA 운영법으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] When Lower Privileges Suffice — tool agent의 과권한 선택을 줄이는 법 | paper-review | 논문 리뷰 | | arXiv 2606.20023 — 최소권한 tool routing, capability modeling, audit log 기반 agent 보안 설계 |
| 아이디어 | 미정 | [논문 리뷰] AtomMem — LLM agent memory를 atomic fact 단위로 디버깅하기 | paper-review | 논문 리뷰 | | arXiv 2606.19847 — fact extraction/update policy, conflict handling, memory regression test 관점 |
| 아이디어 | 미정 | [논문 리뷰] ScholarQuest — agentic paper search benchmark로 연구 에이전트 평가하기 | paper-review | AI 평가/운영 | | arXiv 2606.20235 — taxonomy-guided paper search, evidence trail, verifier 설계 |
| 아이디어 | 미정 | hf CLI for agents: 사람이 쓰던 CLI를 agent-optimized interface로 바꾸기 | tutorial | Agent/MCP 실전 | | Hugging Face 글 기반 — structured output, dry-run, auth boundary, retry-safe command 디자인 |
| 아이디어 | 미정 | [논문 리뷰] Probabilistic Verification — 불확실한 tool agent 정책 검증 | paper-review | 논문 리뷰 | | arXiv 2606.20510 — probabilistic predicate/state transition, Datalog식 runtime policy monitor, agent 보안 게이트 설계 |
| 아이디어 | 미정 | [논문 리뷰] Contagion Networks — multi-agent 평가 bias 전염 | paper-review | AI 평가/운영 | | arXiv 2606.20493 — LLM-as-judge bias propagation, judge diversity, evidence-based 평가 루프 |
| 발행완료 | 2026-06-27 | OpenAI Agents Python: handoff·guardrail·trace를 갖춘 lightweight agent framework | guide | Agent/MCP 실전 | | `2026-06-23-openai-agents-python-handoff-guardrail-tracing.mdx` — 자동 발행 완료, GitHub repo 기반 — agent/handoff/tool/guardrail/trace abstraction을 프레임워크 선택 체크리스트로 정리 |
| 아이디어 | 미정 | LangGraph 1.x: durable execution으로 장기 실행 agent를 만드는 법 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — state, checkpoint, interrupt, replay, observability 중심 production agent 운영 |
| 아이디어 | 미정 | [논문 리뷰] EnterpriseClawBench — 실제 업무 세션으로 agent를 평가하기 | paper-review | AI 평가/운영 | | arXiv 2606.23654 — workplace session 기반 task extraction, verifier, privacy filtering, regression suite 설계 |
| 발행완료 | 2026-06-29 | [논문 리뷰] Plans Don't Persist — context management가 agent runtime의 load-bearing인 이유 | paper-review | 논문 리뷰 | | `2026-06-25-plans-dont-persist-context-management-agents.mdx` — 자동 발행 완료, arXiv 2606.22953 — plan persistence, context partitioning, checkpoint, deviation detector를 agent harness 패턴으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Intent-Governed Tool Authorization — tool agent 권한을 사용자 의도와 묶기 | paper-review | 논문 리뷰 | | arXiv 2606.22916 — intent-bound capability, authorization token, audit log, least privilege gate 설계 |
| 아이디어 | 미정 | Mastra: TypeScript agent framework에서 workflow·memory·eval을 한 번에 보기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — TS 팀을 위한 workflow, tool, memory, eval, deployment surface 체크리스트 |
| 아이디어 | 미정 | [논문 리뷰] OpenThoughts-Agent — agentic model 학습 데이터 recipe | paper-review | 논문 리뷰 | | arXiv 2606.24855 — tool-use/reasoning/task trajectory 데이터 생성과 공개 agent 학습 파이프라인 체크리스트 |
| 아이디어 | 미정 | [논문 리뷰] Grading the Grader — agentic data analysis system 평가법 | paper-review | AI 평가/운영 | | arXiv 2606.24839 — 코드 실행, 수치 검증, 자연어 진단을 분리한 data analysis agent verifier 설계 |
| 아이디어 | 미정 | [논문 리뷰] World Models in Pieces — general agent capability map 인증 | paper-review | AI 평가/운영 | | arXiv 2606.24842 — 평균 점수 대신 world-model 조각별 coverage gap과 구조적 보증을 보는 agent certification |
| 아이디어 | 미정 | Harbor: agent eval과 RL environment를 한 프레임워크에서 돌리기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — environment abstraction, evaluator, rollout log, reward/metric 관리 |
| 아이디어 | 미정 | [논문 리뷰] Unfireable Safety Kernel — 에이전트 런타임 밖에 안전 경계를 두기 | paper-review | 논문 리뷰 | | arXiv 2606.26057 — agent 내부 guardrail 대신 외부 reference monitor/tool broker로 실행 시간 안전 경계를 설계하는 법 |
| 아이디어 | 미정 | [논문 리뷰] Is GraphRAG Needed? — Basic RAG에서 Agentic RAG까지 선택 기준 | paper-review | Agentic RAG | | arXiv 2606.25656 — basic/modular/graph/agentic RAG를 scenario matrix와 context optimization 비용으로 비교 |
| 아이디어 | 미정 | [논문 리뷰] Quantization Inflates Reasoning — low-bit 모델의 숨은 reasoning 비용 | paper-review | AI 추론 최적화 | | arXiv 2606.25519 — 양자화 후 CoT token inflation, total reasoning budget, serving cost 평가법 |
| 아이디어 | 미정 | Microsoft Agent Framework: Python/.NET multi-agent workflow를 한 런타임으로 보기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — orchestration, deployment, observability, enterprise runtime integration 체크리스트 |
| 아이디어 | 미정 | [논문 리뷰] GUI Agents with Hindsight — 실패 경험을 계획 데이터로 바꾸기 | paper-review | 논문 리뷰 | | arXiv 2606.27330 — autonomous exploration, hindsight experience, task decomposition을 browser/GUI agent 운영 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Co-Failure Ceiling — mixture-of-agents 성능 상한선 | paper-review | AI 평가/운영 | | arXiv 2606.27288 — 67개 frontier model co-failure 구조로 routing/voting/mixture-of-agents 설계 기준 만들기 |
| 아이디어 | 미정 | [논문 리뷰] BINEVAL — LLM 평가를 이진 질문 묶음으로 만들기 | paper-review | AI 평가/운영 | | arXiv 2606.27226 — opaque judge score 대신 binary question decomposition과 self-improvement loop 설계 |
| 아이디어 | 미정 | [논문 리뷰] RiVER — 정답 없는 문제에서도 LLM 강화학습하기 | paper-review | 논문 리뷰 | | arXiv 2606.27369 — ranking-induced verifiable reward로 agent 업무 post-training 신호를 만드는 법 |
| 발행완료 | 2026-06-30 | Headroom: tool output과 RAG chunk를 LLM 앞에서 압축하는 context layer | tool | Agent/MCP 실전 | | `2026-06-27-headroom-context-compression-layer.mdx` — 자동 발행 완료, GitHub repo 기반 — output compression, MCP server/proxy, token budget과 answer preservation 체크리스트 |
| 아이디어 | 미정 | [논문 리뷰] Temporal Validity in Retrieval Memory — stale fact를 agent RAG에서 제거하기 | paper-review | Agentic RAG | | arXiv 2606.26511 — temporal validity, stale/current conflict resolution, retrieval memory hygiene 설계 |
| 아이디어 | 미정 | [논문 리뷰] MIRROR — agentic RAG를 novelty-constrained MCTS로 red-team하기 | paper-review | Agentic RAG | | arXiv 2606.26793 — multimodal agentic RAG 공격면, memory-guided MCTS, novelty-constrained red-team harness |
| 아이디어 | 미정 | [논문 리뷰] Semantic Early-Stopping — multi-agent loop를 언제 멈춰야 할까 | paper-review | AI 평가/운영 | | arXiv 2606.27009 — semantic convergence와 utility plateau 기반 반복 agent 비용·품질 제어 |
| 아이디어 | 미정 | gortex: code agent를 위한 local graph 기반 code-intelligence engine | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — multi-repo symbol graph, MCP/API, token budget 절감형 coding agent context layer |
| 아이디어 | 미정 | [논문 리뷰] Prompt Injection in Résumé Screening — 자동 채용 agent의 injection surface | paper-review | 논문 리뷰 | | arXiv 2606.27287 — 제출 문서를 untrusted data로 다루는 document-ranking agent 보안 체크리스트 |
| 아이디어 | 미정 | [논문 리뷰] Paved with True Intents — safety classifier에 의도 모델링 넣기 | paper-review | 논문 리뷰 | | arXiv 2606.27210 — intent-aware guardrail, harm label, tool authorization gate 설계 |
| 아이디어 | 미정 | [논문 리뷰] E-TTS — embodied agent에서 test-time scaling은 어떻게 작동하나 | paper-review | 논문 리뷰 | | arXiv 2606.27268 — 실행 이력·환경 피드백을 policy에 다시 넣는 embodied reasoning scaling |
| 아이디어 | 미정 | Strands Agents Evals: agent 평가를 프레임워크 독립적으로 운영하기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — evaluator abstraction, task dataset, CI regression suite 설계 |
| 아이디어 | 미정 | [논문 리뷰] NOVA — 추천 시스템 아키텍처 진화를 검증 가능한 agent harness로 만들기 | paper-review | 논문 리뷰 | | arXiv 2606.27243 — verification-aware architecture evolution, production metric loop, 안전한 추천 모델 실험 자동화 |
| 아이디어 | 미정 | [논문 리뷰] When are likely answers right? — LLM sequence probability와 correctness calibration | paper-review | AI 평가/운영 | | arXiv 2606.27359 — logprob 기반 confidence, fallback routing, judge-free QA gate 설계 |
| 아이디어 | 미정 | [논문 리뷰] Hardware-Safety-Gated LLM Control — 실험 장비 조작 agent의 물리 안전 경계 | paper-review | 논문 리뷰 | | arXiv 2606.27231 — native control code, hardware interlock, per-operation safety gate를 lab automation agent 설계로 정리 |
| 아이디어 | 미정 | LiveKit Agents: realtime voice/video agent를 production runtime으로 다루기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — room/session, turn detection, streaming, interruption, tool latency를 voice agent 운영 관점으로 정리 |
| 아이디어 | 미정 | agent-harness-generator: 팀별 agent harness를 scaffolding하는 meta-tool | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — CLI, MCP server, memory, hooks/rules를 묶는 reusable agent harness scaffold |
| 아이디어 | 미정 | [논문 리뷰] Agent-Native Immune System — autonomous agent 시대의 보안 아키텍처 | paper-review | 논문 리뷰 | | arXiv 2606.28270 — memory/tool/multi-agent collaboration attack surface와 runtime defense loop 설계 |
| 아이디어 | 미정 | [논문 리뷰] ToolPrivacyBench — tool-using LLM agent의 purpose-bound privacy 평가 | paper-review | AI 평가/운영 | | arXiv 2606.28061 — 목적 제한 privacy, tool trace audit, regression suite를 agent governance로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SHIFT — RAG의 parametric-vs-retrieved knowledge conflict 줄이기 | paper-review | Agentic RAG | | arXiv 2606.27786 — gate-modulated activation steering과 지식 충돌 제어를 RAG grounding 정책으로 해석 |
| 아이디어 | 미정 | Pydantic AI: typed agent framework로 output contract와 tool schema를 강제하기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — typed dependency, structured output, tool schema, eval/test 패턴 |
| 발행완료 | 2026-07-01 | agentgateway: MCP server와 AI agent 앞단의 agentic proxy 설계 | tool | Agent/MCP 실전 | | `2026-06-30-agentgateway-agentic-proxy-infrastructure.mdx` — 자동 발행 완료, GitHub repo 기반 — MCP access control, routing, telemetry, policy enforcement를 gateway 계층으로 분리 |
| 아이디어 | 미정 | [논문 리뷰] Self-Evolving World Models — LLM agent planning의 foresight를 배포 중 갱신하기 | paper-review | 논문 리뷰 | | arXiv 2606.30639 — episodic/semantic memory와 selective foresight로 world model을 실행 중 개선하는 agent planning harness |
| 아이디어 | 미정 | [논문 리뷰] MESA — multi-agent system에서 가장 위험한 communication edge 찾기 | paper-review | 논문 리뷰 | | arXiv 2606.30602 — multi-agent communication graph의 취약 edge 우선순위와 channel hardening 체크리스트 |
| 아이디어 | 미정 | [논문 리뷰] Forensic Trajectory Signatures — agent memory poisoning을 실행 궤적으로 탐지하기 | paper-review | 논문 리뷰 | | arXiv 2606.30566 — memory/tool trajectory invariant와 trace feature 기반 runtime monitor 설계 |
| 아이디어 | 미정 | mcp-use: MCP app과 server를 함께 만드는 fullstack agent framework | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — client integration, server lifecycle, auth/context 전달, 테스트 가능한 MCP app 구조 |
| 아이디어 | 미정 | [논문 리뷰] QVal — long-horizon agent dense supervision을 training 없이 평가하기 | paper-review | AI 평가/운영 | | arXiv 2606.32034 — Q-alignment로 dense supervision 신호를 학습 전 비교하는 agent post-training 평가법 |
| 발행완료 | 2026-07-02 | [논문 리뷰] Generative Skill Composition — agent skill을 합성 가능한 절차 지식으로 다루기 | paper-review | Agent/MCP 실전 | | `2026-07-02-generative-skill-composition-agent-skills.mdx` — 자동 발행 완료, arXiv 2606.32025, procedural memory, skill dependency, sandbox setup을 composable skill package로 보는 harness 설계 |
| 아이디어 | 미정 | [논문 리뷰] CORTEX — RAG hallucination을 token-level 내부 표현으로 잡기 | paper-review | Agentic RAG | | arXiv 2606.31033 — long-form RAG의 span-level hallucination 감지와 production QA overlay 설계 |
| 아이디어 | 미정 | Archestra: MCP registry·gateway·orchestrator를 enterprise agent control plane으로 묶기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — MCP registry, gateway, guardrail, orchestration boundary를 platform architecture 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] AutoMem — memory management를 trainable cognitive skill로 만들기 | paper-review | 논문 리뷰 | | arXiv 2607.01224 — encode/retrieve policy와 file-system operation을 agent의 metamemory skill로 학습하는 설계 |
| 아이디어 | 미정 | [논문 리뷰] Coding Agent 성능 최적화 벤치마크는 정말 믿을 수 있을까 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.01211 — GSO/SWE-Perf/SWE-fficiency류 benchmark의 runtime variance, baseline/reference patch, metric leakage 점검 |
| 아이디어 | 미정 | [논문 리뷰] Adversarial Pragmatics — instruction conflict와 embedded command 평가 | paper-review | AI 평가/운영 | | arXiv 2607.01153 — instruction hierarchy, embedded command, policy ambiguity를 agent safety eval로 정리 |
| 아이디어 | 미정 | hud-python: agent RL environment와 eval을 한 번 정의해 재사용하기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — environment API, rollout, reward/evaluator 재사용, regression suite를 agentic RL 운영 루프로 소개 |
| 발행완료 | 2026-07-04 | [논문 리뷰] Distributed Attacks in Persistent-State AI Control: PR과 시간에 흩어진 coding-agent 공격 | paper-review | 개발자 AI 워크플로 | | `2026-07-04-distributed-attacks-persistent-state-ai-control.mdx` — 자동 발행 완료, arXiv 2607.02514, delayed payload, cross-PR state, CI/audit log 기반 repository governance |
| 아이디어 | 미정 | [논문 리뷰] ReContext — long-context reasoning을 recursive evidence replay로 보강하기 | paper-review | 논문 리뷰 | | arXiv 2607.02509 — context window 크기보다 evidence replay와 agent context manager 설계 관점 |
| 아이디어 | 미정 | [논문 리뷰] EvoPolicyGym — autonomous policy evolution을 final score 너머에서 평가하기 | paper-review | AI 평가/운영 | | arXiv 2607.02440 — policy edit trajectory, regression signal, agentic RL environment 평가 harness |
| 아이디어 | 미정 | IBM mcp-context-forge: MCP·A2A·REST를 묶는 gateway/registry 패턴 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — unified endpoint, access control, observability, protocol bridging을 agent infra로 정리 |
| 아이디어 | 미정 | [논문 리뷰] LACUNA — LLM unlearning이 진짜 parameter에서 지워졌는지 평가하기 | paper-review | AI 평가/운영 | | arXiv 2607.02513 — output-level 차단이 아니라 parameter localization precision과 PII 제거 QA 관점 |
| 아이디어 | 미정 | [논문 리뷰] Program-as-Weights — 자연어 spec을 로컬 fuzzy function으로 컴파일하기 | paper-review | AI 추론 최적화 | | arXiv 2607.02512 — LLM API 호출과 local executable neural artifact 사이의 설계 공간 |
| 아이디어 | 미정 | [논문 리뷰] Online Safety Monitoring — LLM 출력 안전성을 실시간 risk control로 감시하기 | paper-review | AI 평가/운영 | | arXiv 2607.02510 — external verifier, threshold calibration, calibrated alarm system으로 guardrail 설계 |
| 아이디어 | 미정 | [논문 리뷰] TestEvo-Bench — test와 code가 함께 진화하는 coding agent 평가 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.02469 — executable benchmark, test-code co-evolution, CI verifier 설계 |
| 아이디어 | 미정 | agnix: AGENTS.md·MCP·hooks를 위한 linter/LSP | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — repo guidance를 lintable configuration artifact로 다루는 agent harness 운영 패턴 |
| 아이디어 | 미정 | [논문 리뷰] ContextNest — agent context를 감사 가능한 supply chain으로 다루기 | paper-review | Agentic RAG | | arXiv 2607.02116 — provenance, version identity, integrity, point-in-time reconstruction을 agent context governance로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SkillFuzz — agent skill marketplace를 fuzzing하는 법 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.02345 — skill composition, implicit intent discovery, marketplace QA를 coding agent 보안 하네스로 해석 |
| 아이디어 | 미정 | [논문 리뷰] CheckRLM — RAG reasoning의 knowledge-thought coherence 검사 | paper-review | Agentic RAG | | arXiv 2607.02262 — retrieval evidence와 reasoning step mismatch를 잡는 agentic RAG QA gate 설계 |
| 아이디어 | 미정 | Mission Control: self-hosted multi-agent orchestration 대시보드 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — task dispatch, multi-agent workflow, spend monitoring, governance를 control plane으로 묶기 |
| 아이디어 | 미정 | [논문 리뷰] Atomic Task Graph — agent planning을 원자 작업 그래프로 쪼개기 | paper-review | 논문 리뷰 | | arXiv 2607.01942 — task decomposition, dependency edge, execution monitor, 부분 실패 복구 패턴 |
| 아이디어 | 미정 | [논문 리뷰] Cloak and Detonate — agent skill malware를 동적으로 잡는 법 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.02357 — skill marketplace supply-chain, scanner evasion, sandbox detonation, CI quarantine workflow |
| 아이디어 | 미정 | [논문 리뷰] Coding Agents Are Guessing — DevOps action-boundary 위반 평가 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.02294 — underspecified instruction, operational API guardrail, approval checkpoint, least-action policy |
| 아이디어 | 미정 | trpc-agent-go: Go 기반 production agent workflow 런타임 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — graph workflow, MCP/A2A, memory, eval, observability를 Go backend 통합 관점으로 정리 |
| 아이디어 | 미정 | ctx: 작업 창에 맞는 skills·agents·MCP만 로드하는 context router | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — skill/MCP graph, token budget, retrieval policy, agent harness cold-start 최적화 |
| 아이디어 | 미정 | [논문 리뷰] Steerability via Constraints — coding agent oversight를 제약 시스템으로 만들기 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.02389 — allowed action, repository invariant, policy-as-code, review cost 절감 |
| 아이디어 | 미정 | [논문 리뷰] DRIFTLENS — 개인화 memory가 reasoning trajectory를 어떻게 drift시키나 | paper-review | AI 평가/운영 | | arXiv 2607.02374 — memory-induced reasoning drift, trace 비교, personalization regression suite |
| 아이디어 | 미정 | [논문 리뷰] CLAP — domain agent post-training을 폐루프 release control로 운영하기 | paper-review | AI 평가/운영 | | arXiv 2607.01846 — offline/application mismatch, adapter release gate, rollback 기준 |
| 아이디어 | 미정 | [논문 리뷰] Reasoning effort, not tool access — agentic code generation에서 진짜 신뢰도를 사는 것 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.02436 — tool access ablation, reasoning budget, first-try reliability |
| 발행완료 | 2026-07-07 | open-multi-agent: goal을 task DAG로 쪼개는 TypeScript multi-agent orchestration | tool | Agent/MCP 실전 | | `2026-07-07-open-multi-agent-task-dag-orchestration.mdx` — 자동 발행 완료, GitHub repo 기반 — coordinator, task DAG, provider abstraction, failure/retry policy |
| 아이디어 | 미정 | [논문 리뷰] LLM-as-a-Verifier — verification을 LLM scaling axis로 다루기 | paper-review | AI 평가/운영 | | arXiv 2607.05391 — solution verifier, reward signal, regression gate, tool trajectory QA를 agent 실행 검증 substrate로 해석 |
| 아이디어 | 미정 | [논문 리뷰] CompactionRL — long-horizon agent context 압축을 RL 루프에 넣기 | paper-review | 논문 리뷰 | | arXiv 2607.05378 — context compaction trigger, state 보존, rollout continuation을 long-running agent runtime 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SovereignPA-Bench — personal agent의 consent와 intent 평가 | paper-review | AI 평가/운영 | | arXiv 2607.05363 — evolving intent, consent constraint, platform mediation, audit trail을 user-owned agent governance 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] EdgeBench — environment interaction에서 agent scaling law 찾기 | paper-review | AI 평가/운영 | | arXiv 2607.05155 — real-world task interaction log와 environment learning curve를 agent post-training 운영 관점으로 설명 |
| 아이디어 | 미정 | bitrouter: agentic loop를 위한 LLM gateway와 router 설계 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — provider abstraction, fallback, cost/latency policy, harness-agnostic integration |
| 발행완료 | 2026-07-09 | [논문 리뷰] DynaKRAG — multi-hop RAG evidence control policy | paper-review | Agentic RAG | | `2026-07-09-dynakrag-multihop-rag-evidence-control.mdx` — 자동 발행 완료, arXiv 2607.06507, missing fact, bridge entity, sufficiency signal을 agentic RAG runtime 설계로 풀기 |
| 아이디어 | 미정 | [논문 리뷰] Doomed from the Start — 실패할 agent episode 조기 중단 | paper-review | AI 평가/운영 | | arXiv 2607.06503 — internal representation probe와 recall-controlled abort cascade를 agent 비용·품질 게이트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Danus — fact-graph memory로 수학 reasoning agent orchestration | paper-review | 논문 리뷰 | | arXiv 2607.06447 — fact-graph memory, parallel proof coordination, verifier boundary를 연구 에이전트 설계로 해석 |
| 아이디어 | 미정 | oh-my-pi: hash-anchored edit와 LSP를 갖춘 terminal coding agent harness | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — hash-anchored edits, LSP context, browser/subagent/tool harness를 coding agent runtime 패턴으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Structural Trajectory Analysis — noisy agent trace에서 root cause 뽑기 | paper-review | AI 평가/운영 | | arXiv 2607.07702 — 장기 실행 agent trace를 구조화해 root cause graph와 policy patch 우선순위를 뽑는 QA 루프 |
| 아이디어 | 미정 | [논문 리뷰] SkillCenter — source-grounded agent skill library 운영법 | paper-review | Agent/MCP 실전 | | arXiv 2607.07676 — 21만 개 skill library를 기준으로 schema, source grounding, retrieval/retirement, harness 적용 체크리스트 정리 |
| 아이디어 | 미정 | [논문 리뷰] Agentic Data Environments — 데이터베이스 앞에 agent-safe 작업 환경 만들기 | paper-review | Agent/MCP 실전 | | arXiv 2607.07397 — DB tool 권한, mutation boundary, rollback, query sandbox, auditability를 agent infra로 해석 |
| 아이디어 | 미정 | eval-view: agent regression test를 tool-call diff와 snapshot으로 운영하기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — LangGraph/CrewAI/OpenAI/Anthropic agent의 tool-call diff, snapshot, CI regression gate 설계 |
| 아이디어 | 미정 | [논문 리뷰] Remember When It Matters — long-horizon agent의 behavioral state decay 막기 | paper-review | 논문 리뷰 | | arXiv 2607.08716 — 별도 memory agent가 structured memory bank를 갱신하고 필요할 때 reminder를 주입하는 runtime intervention 패턴 |
| 아이디어 | 미정 | [논문 리뷰] WebSwarm — recursive multi-agent web search orchestration | paper-review | 논문 리뷰 | | arXiv 2607.08662 — 단일 search loop 대신 task decomposition, recursive expansion, evidence-grounded aggregation으로 research agent 설계 |
| 아이디어 | 미정 | [논문 리뷰] Token-Flow Firewall — persistent agent의 semantic runtime auditing | paper-review | 논문 리뷰 | | arXiv 2607.08395 — memory/tool/retrieval token flow가 privileged sink로 가기 전 위험 흐름을 차단하는 agent 보안 아키텍처 |
| 아이디어 | 미정 | [논문 리뷰] ProjAgent — repo-level coding agent의 procedural retrieval | paper-review | 개발자 AI 워크플로 | | arXiv 2607.08691 — identifier/semantic similarity를 넘어 절차적으로 비슷한 repo 함수를 찾아 code generation context로 쓰는 법 |
| 발행완료 | 2026-07-11 | Prismor: rogue tool call을 실행 전에 잡는 agent runtime firewall | tool | 개발자 AI 워크플로 | | `content/posts/2026-07-11-prismor-agent-runtime-firewall.mdx` — 자동 발행 완료, GitHub repo 기반 — Claude Code/Codex/framework SDK 앞에서 dangerous command, secret leak, prompt injection을 pre-tool-call policy로 막기 |
| 아이디어 | 미정 | [논문 리뷰] Workflow as Knowledge — LLM workflow를 실행 로그가 아니라 지식 그래프로 다루기 | paper-review | Agent/MCP 실전 | | arXiv 2607.08740 — symbolic workflow, checkpoint provenance, human approval edge, workflow memory를 agent runtime 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] IdeaGene-Bench — 연구 에이전트가 논문 계보를 이해하는지 평가하기 | paper-review | AI 평가/운영 | | arXiv 2607.08758 — mechanism inheritance, limitation repair, lineage-grounded generation, evidence trail 기반 research agent 평가 |
| 아이디어 | 미정 | [논문 리뷰] Quantization Effects — low-bit LLM 평가는 accuracy보다 behavior drift를 봐야 한다 | paper-review | AI 추론 최적화 | | arXiv 2607.08734 — correctness agreement, output distribution shift, serving QA, fallback policy 체크리스트 |
| 아이디어 | 미정 | Heurist Agent Framework: reasoning·memory·MCP·agent-as-a-service를 한 런타임에 묶기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — reasoning loop, tool registry, memory, MCP, deployment interface를 framework 선택 기준으로 정리 |
| 아이디어 | 미정 | DeerFlow: long-horizon research·coding agent harness의 구성 요소 뜯어보기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — planner, sandbox, memory, subagent routing, artifact generation 경계를 repo architecture로 분석 |
| 아이디어 | 미정 | [논문 리뷰] AgentLens — coding agent 평가는 production trajectory review로 봐야 한다 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.06624 — production trace review, failure taxonomy, CI regression gate를 coding agent 평가 운영법으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] MCP Security-Aware Tool Descriptions — tool 설명으로 taint-style 취약점 줄이기 | paper-review | Agent/MCP 실전 | | arXiv 2607.07461 — MCP tool schema·description을 trust boundary와 data-flow 보안 인터페이스로 설계 |
| 아이디어 | 미정 | [논문 리뷰] WebRetriever — web agent 평가에서 efficiency와 coverage를 같이 보기 | paper-review | AI 평가/운영 | | arXiv 2607.06118 — web task benchmark, evidence coverage, browsing cost, verifier를 agent QA metric으로 정리 |
| 아이디어 | 미정 | mcp-observatory: MCP server를 agent에 붙이기 전 테스트·보안·모니터링하기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — MCP server contract test, security scan, prompt-injection/secret leak 점검, monitoring 체크리스트 |
| 아이디어 | 미정 | [논문 리뷰] When the Judge Changes — LLM-as-judge 교체가 평가 숫자를 흔드는 방식 | paper-review | AI 평가/운영 | | arXiv 2607.08535 — evaluator replacement ambiguity, rank stability, judge drift monitor를 agent regression suite로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Relaxed Speculative Decoding — lossless를 포기하면 inference latency를 얼마나 줄일 수 있나 | paper-review | AI 추론 최적화 | | arXiv 2607.08690 — relaxed acceptance, resampling trade-off, serving QA gate를 production inference 정책으로 정리 |
| 아이디어 | 미정 | Chidori: durable·replayable agent run을 기본값으로 만든 프레임워크 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — checkpoint, replay, resume, failure recovery를 production agent runtime 선택 기준으로 소개 |
| 아이디어 | 미정 | AssetOpsBench: Industry 4.0 agent를 benchmark와 orchestration으로 같이 보기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — domain task harness, orchestration layer, verifier, maintenance workflow를 enterprise agent 평가 패턴으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Agora — agent task allocation을 auction mechanism으로 설계하기 | paper-review | Agent/MCP 실전 | | arXiv 2607.09600 — expert/tool bidding, cost-quality trade-off, incentive-compatible allocation을 agent router 설계로 해석 |
| 발행완료 | 2026-07-14 | [논문 리뷰] SLBench — agent skill 파일의 논리 관계를 테스트로 바꾸기 | paper-review | 개발자 AI 워크플로 | | `content/posts/2026-07-14-slbench-skill-logic-agent-skills.mdx` — 자동 발행 완료, arXiv 2607.09016 — precondition·constraint·fallback을 executable contract와 regression test로 만드는 운영법 |
| 아이디어 | 미정 | [논문 리뷰] Reason Less, Verify More — tool agent 정책 위반을 deterministic gate로 잡기 | paper-review | Agent/MCP 실전 | | arXiv 2607.07405 — silent wrong state, deterministic pre/post gate, audit log 기반 runtime safety pattern |
| 아이디어 | 미정 | [논문 리뷰] Forged Reasoning Attacks — agent memory poisoning의 다음 공격면 | paper-review | 논문 리뷰 | | arXiv 2607.05029 — reasoning-history poisoning, rationale provenance, memory write gate, quarantine 설계 |
| 아이디어 | 미정 | Future AGI: agent eval·observability·simulation을 한 플랫폼으로 묶기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — traces, evals, simulations, datasets, guardrails를 agent release gate로 묶는 법 |
| 아이디어 | 미정 | [논문 리뷰] MM-ToolSandBox — visual tool-calling agent 평가 환경 | paper-review | AI 평가/운영 | | arXiv 2607.11818 — 500+ tools, 16개 domain, visual grounding/stateful sandbox를 agent QA harness로 해석 |
| 아이디어 | 미정 | [논문 리뷰] Distributed Backdoors — multi-agent harm은 한 메시지씩 보면 놓친다 | paper-review | 논문 리뷰 | | arXiv 2607.11751 — local monitor blind spot, compositional harm, cross-agent trace audit 기반 runtime firewall 설계 |
| 아이디어 | 미정 | [논문 리뷰] RAGU — multi-step GraphRAG engine을 작게 운영하기 | paper-review | Agentic RAG | | arXiv 2607.11683 — compact domain LLM, graph refinement, entity/relation 정제를 production RAG 운영법으로 정리 |
| 아이디어 | 미정 | Litefuse — agent observability와 evaluation을 가볍게 붙이는 법 | tutorial | AI 평가/운영 | | GitHub repo 기반 — trace schema, eval dataset, failure triage, CI regression gate를 작은 팀용 QA stack으로 소개 |
| 발행완료 | 2026-07-16 | [논문 리뷰] Complexity-Aware Agents — 쉬운 작업에 과한 reasoning을 쓰지 않는 법 | paper-review | Agent/MCP 실전 | | `content/posts/2026-07-16-complexity-aware-agents-reasoning-budget.mdx` — 자동 발행 완료, arXiv 2607.13034, 작업 복잡도별 reasoning·context·tool budget 조절과 effort routing을 agent harness 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] MemOps — long-horizon memory를 lifecycle operation으로 평가하기 | paper-review | AI 평가/운영 | | arXiv 2607.12893 — create/update/delete/retrieve, conflict resolution, memory regression suite 설계 |
| 아이디어 | 미정 | [논문 리뷰] No-Reference LLM Judges — 정답 없는 평가에서 generous bias 줄이기 | paper-review | AI 평가/운영 | | arXiv 2607.12885 — rubric anchoring, calibration, judge drift monitor를 agent eval 운영 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] PalmClaw — mobile-first on-device agent framework의 설계 포인트 | paper-review | Agent/MCP 실전 | | arXiv 2607.13027 — native mobile tool interface, 앱 sandbox, privacy boundary를 personal agent runtime 관점으로 해석 |
| 아이디어 | 미정 | hud-python — agent RL environment와 eval을 한 번 정의해 재사용하기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — environment API, rollout, reward/evaluator 재사용, CI regression suite를 agentic RL 운영 루프로 소개 |
| 아이디어 | 미정 | [논문 리뷰] TRACE — long-horizon agent의 turn-level credit assignment | paper-review | 논문 리뷰 | | arXiv 2607.13988 — final outcome reward를 turn별 dense supervision으로 바꾸는 agent post-training/eval harness 설계 |
| 아이디어 | 미정 | [논문 리뷰] AgentCheck — MCP agent failure를 reproduce-intervene-mitigate 루프로 관리하기 | paper-review | Agent/MCP 실전 | | arXiv 2607.11098 — tool timeout/stale result/description poisoning을 재현 가능한 regression case와 mitigation workbench로 운영 |
| 아이디어 | 미정 | [논문 리뷰] Harness Handbook — evolving agent harness를 읽고 고치는 법 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.13285 — prompt/state/tool/orchestration harness를 가독성·탐색성·편집성 있는 configuration substrate로 다루기 |
| 아이디어 | 미정 | jcode: hash-anchored edits와 LSP를 갖춘 coding agent harness | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — hash-anchored edit, LSP context, subagent/tool routing을 coding agent runtime architecture로 소개 |
| 발행완료 | 2026-07-18 | [논문 리뷰] MCPEvol-Bench — MCP server 변화에 agent가 적응하는지 평가하기 | paper-review | Agent/MCP 실전 | | `content/posts/2026-07-18-mcpevol-bench-mcp-server-evolution.mdx` — 자동 발행 완료, arXiv 2607.14642, MCP mutation operator, tool description drift, backward compatibility, regression suite 설계 |
| 아이디어 | 미정 | [논문 리뷰] SearchOS-V1 — deep search agent의 진행 상태를 공유 메모리로 만들기 | paper-review | 논문 리뷰 | | arXiv 2607.15257 — relational schema completion, shared state, multi-agent search collaboration, evidence-grounded aggregation |
| 아이디어 | 미정 | [논문 리뷰] SEED — agentic RL에서 trajectory를 hindsight skill로 증류하기 | paper-review | 논문 리뷰 | | arXiv 2607.14777 — on-policy trajectory를 hindsight skill로 바꾸는 post-training 데이터 flywheel |
| 아이디어 | 미정 | [논문 리뷰] D-Cut — batched speculative decoding에서 검증 깊이를 동적으로 자르기 | paper-review | AI 추론 최적화 | | arXiv 2607.14647 — batch 전체 verification budget, adaptive pruning, serving latency/throughput trade-off |
| 아이디어 | 미정 | Microsoft MCP catalog: 공식 MCP server 묶음으로 보는 enterprise tool integration | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — catalog, auth, data boundary, versioning을 agent tool platform 운영 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Bridge Evidence — multi-step agentic search에서 진짜 유용한 근거란 무엇인가 | paper-review | Agentic RAG | | arXiv 2607.15253 — static retrieval utility와 causal utility를 구분해 search agent의 evidence selection/planning을 설계 |
| 아이디어 | 미정 | [논문 리뷰] Plover — GUI agent를 plan-centric interaction으로 조종하기 | paper-review | Agent/MCP 실전 | | arXiv 2607.15193 — plan representation, user steering, recovery loop를 desktop/browser agent UX 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] AutoSynthesis — meta-analysis를 multi-agent evidence pipeline으로 자동화하기 | paper-review | AI 평가/운영 | | arXiv 2607.15247 — screening, extraction, verifier, human review boundary를 research agent evidence synthesis로 해석 |
| 아이디어 | 미정 | heym: prompt와 visual canvas를 오가는 self-hosted agent workflow builder | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — RAG, MCP, HITL, observability, eval, token cost tracking을 작은 팀용 runtime governance로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Cost-Aware Security Agents — 보안 agent 평가는 성공률만 보면 안 된다 | paper-review | AI 평가/운영 | | arXiv 2607.15263 — security agent의 cost-quality frontier, tool budget, escalation policy를 eval harness로 설계 |
| 아이디어 | 미정 | [논문 리뷰] MemPoison — persistent memory agent의 구조적 blind spot | paper-review | 논문 리뷰 | | arXiv 2607.14651 — memory ingestion, quarantine, provenance, replay regression test를 agent runtime 보안으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SmartRAG — mobile device 위의 native graph-based RAG | paper-review | Agentic RAG | | arXiv 2607.14661 — on-device graph memory, privacy, latency, offline 제약을 mobile assistant RAG 설계로 연결 |
| 아이디어 | 미정 | GitHub Agentic Workflows MCP Gateway — repo-native agent workflow 앞단의 gateway | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — MCP gateway, repo permission, workflow trigger, trace/audit boundary 운영 패턴 |
| 아이디어 | 미정 | wirken: agent 시대의 switchboard — credential vault와 hash-chained audit log | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — channel isolation, encrypted credential vault, per-session audit log를 agent control plane으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] LongStraw — 고정 GPU 예산으로 2M+ long-context RL을 돌리는 법 | paper-review | AI 추론 최적화 | | arXiv 2607.14952 — sequence packing, reward signal, GPU budget, serving-time context policy를 long-horizon agent 운영 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] On-Policy Delta Distillation — reasoning 모델 업데이트를 작게 증류하기 | paper-review | 논문 리뷰 | | arXiv 2607.15161 — on-policy trajectory, delta objective, regression risk, agent post-training release gate |
| 아이디어 | 미정 | judgeval: agent 평가를 continuous-improvement stack으로 운영하기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — dataset/evaluator/tracing, CI gate, production feedback loop를 작은 팀 agent QA workflow로 정리 |
| 아이디어 | 미정 | pdf-reader-mcp: PDF를 agent용 evidence layer로 바꾸는 MCP 서버 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — visual crop, page evidence, structured extraction, citation boundary를 agent document tool 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] PagedWeight — MoE serving에서 expert weight와 KV cache를 같이 줄이기 | paper-review | AI 추론 최적화 | | arXiv 2607.16184 — dynamic quality-aware weight quantization, KV cache budget, memory/throughput/accuracy trade-off |
| 아이디어 | 미정 | [논문 리뷰] When Do Multi-Agent Systems Help? — 정보 병목으로 보는 MAS 선택 기준 | paper-review | Agent/MCP 실전 | | arXiv 2607.16133 — task decomposition, communication bottleneck, single-agent vs multi-agent 선택 기준 |
| 아이디어 | 미정 | [논문 리뷰] ToolVerse — massive tool environment에서 long-horizon agentic RL 평가하기 | paper-review | AI 평가/운영 | | arXiv 2607.15660 — tool discovery, environment lifecycle, reward/curriculum, regression suite 설계 |
| 아이디어 | 미정 | [논문 리뷰] Scalable LLM Agent Tool Access in the Cloud — MCP를 클라우드 규모로 운영하기 | paper-review | Agent/MCP 실전 | | arXiv 2607.15593 — MCP gateway, registry, auth boundary, tenant isolation, observability |
| 발행완료 | 2026-07-21 | LightAgent: hooks·memory·guardrails를 갖춘 lightweight Python agent framework | tool | Agent/MCP 실전 | | `content/posts/2026-07-21-lightagent-lightweight-python-agent-framework.mdx` — 자동 발행 완료, GitHub repo 기반 — lifecycle hooks, memory abstraction, guardrail, tracing, workflow composition |
| 아이디어 | 미정 | [논문 리뷰] Automated Discovery Has No Universally Superior Harness | paper-review | AI 평가/운영 | | arXiv 2607.18235 — automated discovery harness를 archive·selection·exploration·budget allocation으로 분해하고 online adaptation을 agent 운영 전략으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SWE-Pruner Pro — coding agent context pruning을 agent 내부 표현으로 하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.18213 — 별도 classifier 대신 agent hidden signal로 code/tool-output relevance를 추정하는 context manager 패턴 |
| 아이디어 | 미정 | [논문 리뷰] Adaptive Adversaries — multi-turn LLM agent security benchmark | paper-review | Agent/MCP 실전 | | arXiv 2607.18063 — 적응형 공격자 agent, multi-round prompt injection, regression red-team harness 설계 |
| 아이디어 | 미정 | NVIDIA NeMo Gym: environment로 모델과 agent를 평가·개선하기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — environment API, rollout log, reward/evaluator, CI regression suite를 agentic RL 운영 루프로 소개 |
| 아이디어 | 미정 | [논문 리뷰] CodeRescue — coding agent 실패를 예산 안에서 복구 라우팅하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.19338 — 실패 trace, actionable feedback, escalation policy, cost-quality trade-off를 coding agent 운영 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] ResearchArena — 자동 AI R&D agent의 sabotage와 monitoring 평가 | paper-review | AI 평가/운영 | | arXiv 2607.19321 — sabotage scenario, monitor design, trusted/untrusted agent boundary, audit trail 기반 AI R&D agent governance |
| 아이디어 | 미정 | [논문 리뷰] Evidence-Aware RL — long-context reasoning의 반복 복사를 줄이기 | paper-review | Agentic RAG | | arXiv 2607.19345 — evidence-aware reward, repetitive copying detector, grounding/coverage metric을 research/RAG agent QA로 연결 |
| 아이디어 | 미정 | LangGraph long-running workflow — stateful business agent 경로 설계 | tutorial | Agent/MCP 실전 | | arXiv 2607.19297 — graph path, durable state, interrupt/replay, business workflow failure mode를 production agent architecture로 정리 |
| 아이디어 | 미정 | Vestige: time-travel MCP memory로 장애 원인을 거슬러 찾기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — Rust MCP server, time-travel retrieval, local-first 운영, incident debugging workflow를 agent observability 관점으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] ChannelGuard — multi-agent channel injection을 runtime에서 막기 | paper-review | Agent/MCP 실전 | | arXiv 2607.19430 — agent 간 message channel, provenance, monitor coverage, runtime firewall 설계 |
| 아이디어 | 미정 | [논문 리뷰] Notes to Self — LLM agent의 경험 abstraction memory | paper-review | 논문 리뷰 | | arXiv 2607.20372 — 실패 경험을 전략·주의사항으로 압축하는 experiential memory와 retrieval trigger 설계 |
| 아이디어 | 미정 | [논문 리뷰] HyMCache — multi-turn agent serving의 KV cache memory tiering | paper-review | AI 추론 최적화 | | arXiv 2607.18141 — HBM/DRAM/CXL 기반 reusable KV state 운영과 latency trade-off |
| 아이디어 | 미정 | [논문 리뷰] AgentAbstain — agent가 행동하지 말아야 할 때를 평가하기 | paper-review | AI 평가/운영 | | arXiv 2607.10059 — ambiguity, conflicting constraints, tool failure에서 abstain·escalation policy 설계 |
| 아이디어 | 미정 | Containarium — SSH-native sandbox와 eBPF egress policy로 agent 실행 격리 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — LXC/Kubernetes backend, MCP-native CLI, network egress control을 agent runtime 보안 경계로 소개 |
| 발행완료 | 2026-07-25 | [논문 리뷰] Agentic Context Management — agent memory를 lifecycle로 다루기 | paper-review | 논문 리뷰 | 17 | `content/posts/2026-07-25-agentic-context-management-lifecycle-architecture.mdx` — 자동 발행 완료, arXiv 2607.21503, context lifecycle, compaction trigger, memory tier, cost ceiling을 agent runtime 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] OpenForgeRL — harness-native agent를 end-to-end RL로 학습하기 | paper-review | AI 평가/운영 | | arXiv 2607.21557 — stateful multi-process harness를 RL environment로 감싸는 agent post-training 운영법 |
| 아이디어 | 미정 | [논문 리뷰] Euclid-MCP — Prolog를 MCP 서버로 붙이는 deterministic reasoning layer | paper-review | Agent/MCP 실전 | | arXiv 2607.21412 — MCP tool schema, deterministic verifier, compliance workflow를 neuro-symbolic agent 패턴으로 정리 |
| 아이디어 | 미정 | Arcade MCP — agent tool 개발을 framework와 server runtime으로 표준화하기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — custom capability 개발, tool packaging, auth/context, testable MCP runtime 설계 |
| 아이디어 | 미정 | [논문 리뷰] AREX — deep research agent의 recursive self-improvement loop | paper-review | AI 평가/운영 | | arXiv 2607.21461 — constraint-wise verification, recursive refinement, evidence budget을 research agent runtime 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] GRADRAG — multi-agent RAG prompt를 그래프 전체에서 같이 튜닝하기 | paper-review | Agentic RAG | | arXiv 2607.21324 — cross-component prompt adaptation과 pipeline-level credit assignment를 RAG 운영 튜토리얼로 해석 |
| 아이디어 | 미정 | [논문 리뷰] MemTools — agent memory 연구를 interoperable framework로 표준화하기 | paper-review | AI 평가/운영 | | arXiv 2607.21404 — memory lifecycle API, heterogeneous memory, evaluation contract 설계 |
| 아이디어 | 미정 | [논문 리뷰] Auditing Provenance Sensitivity — agent action 근거 권한 감사 | paper-review | Agent/MCP 실전 | | arXiv 2607.20827 — permitted evidence labeling, action-specific audit, tool argument gate를 agent 보안 QA로 설명 |
| 아이디어 | 미정 | pydantic-deepagents: self-hosted coding agent와 Python framework를 같이 보기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — sandboxed execution, typed tool contract, checkpoints, multi-agent teams를 coding agent runtime architecture로 소개 |
| 아이디어 | 미정 | [논문 리뷰] ChainWatch — MCP agent의 multi-step attack을 kill chain으로 탐지하기 | paper-review | Agent/MCP 실전 | | arXiv 2607.19432 — per-call 방어를 넘어 sequence-level attack detector와 audit log 기반 MCP gateway 설계 |
| 아이디어 | 미정 | [논문 리뷰] Schema-Bound MCP Skills — 과학 장비 조작 agent에 물리 경계 붙이기 | paper-review | Agent/MCP 실전 | | arXiv 2607.17012 — schema validation, physical bounds, host-process adapter로 lab automation agent 안전 경계 설계 |
| 아이디어 | 미정 | [논문 리뷰] FedAgentKE — heterogeneous agent 사이의 경험 지식 진화 | paper-review | 논문 리뷰 | | arXiv 2607.21361 — local memory 고립을 넘는 federated semantic knowledge evolution과 privacy boundary |
| 아이디어 | 미정 | codanna: AI coding agent를 위한 local code intelligence MCP server | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — local symbol graph, MCP interface, relation retrieval로 coding agent context budget 줄이기 |
| 아이디어 | 미정 | [논문 리뷰] Tencent WorkBuddy Bench — contamination-resistant coding-agent benchmark | paper-review | 개발자 AI 워크플로 | | arXiv 2607.20911 — task construction, subset별 scoring, CodeBuddy/Claude Code harness를 coding-agent eval 운영법으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] LLMs Get Lost in Evolving User Intent — 협업 agent의 intent tracking 평가 | paper-review | AI 평가/운영 | | arXiv 2607.20734 — evolving intent, memory/update policy, clarification trigger를 personal agent eval로 해석 |
| 아이디어 | 미정 | [논문 리뷰] Sample-Efficient Learning from Agent Experience — 시행착오 trace 증류하기 | paper-review | 논문 리뷰 | | arXiv 2607.21051 — trial-and-error experience, in-context learning, experience distillation, eval replay 관점 |
| 아이디어 | 미정 | remnic: user-aware agent를 위한 scoped memory와 provenance layer | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — scoped memory, provenance, correction workflow, eval hook, MCP/HTTP boundary 설계 |
| 작성중 | 2026-07-28 | [논문 리뷰] The Regression Tax — agent skill의 숨은 regression cost | paper-review | AI 평가/운영 | | `content/posts/2026-07-28-regression-tax-agent-skills.mdx` — arXiv 2607.22520, skill library 추가가 평균 성능 뒤에서 만드는 task별 악화, rollback gate, regression budget 설계 |
| 아이디어 | 미정 | [논문 리뷰] TRACE-ROUTER — agentic workflow에서 LLM router를 trajectory 단위로 보기 | paper-review | Agent/MCP 실전 | | arXiv 2607.22465 — call-level routing 한계를 넘어 trace consistency, cost-quality frontier, adaptive routing 정책 설계 |
| 아이디어 | 미정 | [논문 리뷰] CausalForge — 연구 에이전트의 judge를 formal verifier로 바꾸기 | paper-review | 논문 리뷰 | | arXiv 2607.22511 — causal inference automated research loop, formal check, 실패 피드백, archive selection |
| 아이디어 | 미정 | [논문 리뷰] DBA-Bench — production-fidelity database operations agent benchmark | paper-review | AI 평가/운영 | | arXiv 2607.22165 — live DB, multi-turn read/write, mutation boundary, rollback/verifier metric 기반 DB agent QA |
| 아이디어 | 미정 | Orca: parallel coding agent fleet를 돌리는 ADE 구조 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — 여러 coding agent 병렬 실행, workspace isolation, 결과 비교·merge, fleet 운영 UX |
| 아이디어 | 미정 | [논문 리뷰] Multi-Turn Long-Horizon Planning — agentic distillation으로 계획 능력 만들기 | paper-review | 논문 리뷰 | | arXiv 2607.24720 — on-policy trajectory distillation, planning trace 평가, post-training 데이터 루프를 agent 학습 파이프라인으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Eviction as Estimation — test-time memory를 고정 지연 추정 문제로 보기 | paper-review | AI 추론 최적화 | | arXiv 2607.24667 — bounded working memory, fixed-lag smoothing, KV cache/memory eviction 정책을 agent serving 관점으로 해석 |
| 아이디어 | 미정 | [논문 리뷰] APS-RAG — scientific facility를 위한 corrective agentic hybrid RAG | paper-review | Agentic RAG | | arXiv 2607.24663 — 로그북·문서·위키·실시간 운영 데이터를 묶는 corrective RAG와 operations-grounded 평가 설계 |
| 아이디어 | 미정 | [논문 리뷰] Agentic Permissions Policy Algebra — taint confinement로 agent 권한 격리하기 | paper-review | Agent/MCP 실전 | | arXiv 2607.24625 — permission algebra, taint tracking, tool boundary, declassification rule을 agent gateway 보안 패턴으로 정리 |
| 아이디어 | 미정 | coder_eval: Claude Code skills·MCP·CLI를 agent usage suite로 테스트하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — YAML scenario, activation check, sandboxed A/B experiment, CI gate로 coding-agent tool QA 운영 |
| 아이디어 | 미정 | [논문 리뷰] UniMem — episodic/parametric memory를 agent가 스스로 라우팅하기 | paper-review | 논문 리뷰 | | arXiv 2607.26017 — routing token, memory consolidation, boundary-agnostic task stream을 agent memory 운영 패턴으로 정리 |
| 작성중 | 2026-07-30 | [논문 리뷰] Desktop-Delta Bench — GUI agent의 화면 전이 이해 평가 | paper-review | AI 평가/운영 | | `content/posts/2026-07-30-desktop-delta-bench-gui-agent-transitions.mdx` — arXiv 2607.26041, stale observation, state verification, source tracking, recovery loop를 computer-use agent QA로 해석 |
| 아이디어 | 미정 | [논문 리뷰] MemLens — value-aware agent memory management | paper-review | AI 평가/운영 | | arXiv 2607.25992 — Shapley-style memory value, lifecycle dashboard, low-value memory pruning을 memory observability로 정리 |
| 아이디어 | 미정 | Kody: agent의 memory·keys·automation을 MCP host 밖에 두는 home layer | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — portable assistant home, key boundary, memory/storage, automation surface를 personal agent infra로 소개 |
| 아이디어 | 미정 | [논문 리뷰] MemSecBench — agent memory poisoning lifecycle 평가 | paper-review | AI 평가/운영 | | arXiv 2607.27080 — Write-Execute-Forget protocol, persistence-to-consequence trace, selective repair를 memory regression suite로 정리 |
| 아이디어 | 미정 | [논문 리뷰] InferScale — 개인화 memory를 KV cache로 주입하는 serving 설계 | paper-review | AI 추론 최적화 | | arXiv 2607.27090 — repeated prompt prefill 대신 reusable KV state와 vLLM paged cache injection으로 TTFT 줄이는 법 |
| 아이디어 | 미정 | [논문 리뷰] Scores Are Not Decisions — tool acquisition의 cost-aware stopping | paper-review | Agent/MCP 실전 | | arXiv 2607.27083 — top-k tool ranking을 넘어 marginal utility, context load, privacy exposure를 함께 제어하는 runtime budget gate |
| 아이디어 | 미정 | [논문 리뷰] SpecFirst — coding agent의 행동 명세 추출을 1단계로 분리하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.27167 — execute-only oracle probing, behavioral specification elicitation, context drift 방지 workflow |
| 아이디어 | 미정 | Doberman-Core — agent runtime policy enforcement와 audit log 설계 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — guardrail, prompt-injection defense, tool permission, monitoring을 deployment 보안 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] OSReward — computer-use agent reward model 평가 표준화 | paper-review | AI 평가/운영 | | arXiv 2607.28609 — cross-platform CUA trajectory verifier, reward model 신뢰도, evaluator drift를 agent QA gate로 정리 |
| 발행완료 | 2026-08-01 | [논문 리뷰] ORCA-bench — oncall RCA agent는 코딩 벤치마크와 다르다 | paper-review | AI 평가/운영 | | `content/posts/2026-08-01-orca-bench-oncall-rca-agents.mdx` — 자동 발행 완료, arXiv 2607.28545, telemetry·source·모호한 장애 신고를 엮는 oncall RCA agent 평가 harness |
| 아이디어 | 미정 | [논문 리뷰] Change2Task — repo 변경 이력을 executable coding-agent task로 바꾸기 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.28591 — PR history 기반 task extraction, environment reconstruction, verifier 생성, contamination 관리 |
| 아이디어 | 미정 | [논문 리뷰] MANTA — self-evolving multi-agent system의 topology 적응 | paper-review | Agent/MCP 실전 | | arXiv 2607.28527 — agent 수보다 communication topology, specialization, validation edge 설계 관점 |
| 아이디어 | 미정 | deja-vu — coding agent 세션 기록을 local memory로 재활용하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — 세션 로그 indexing, harness cross-compatibility, cold-start context injection을 local-first memory로 소개한다 |
| 아이디어 | 미정 | [논문 리뷰] ReToken — long visual context를 KV cache retrieval 문제로 바꾸기 | paper-review | AI 추론 최적화 | | arXiv 2607.28627 — learnable retrieval token, visual KV cache, sparse visual token selection을 multimodal agent serving으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Beacon — visual reasoning agent가 tool을 언제 써야 하는지 배우기 | paper-review | Agent/MCP 실전 | | arXiv 2607.28595 — mode adaptiveness, tool effect, 불필요한 tool call 억제를 visual agent budget gate로 해석 |
| 아이디어 | 미정 | [논문 리뷰] Local CUA Inference-Time Scaling — 작은 computer-use agent에서 compute를 어디에 써야 하나 | paper-review | AI 평가/운영 | | arXiv 2607.28573 — local CUA의 contextual/temporal/structural/parallel scaling failure mode와 latency-quality trade-off |
| 아이디어 | 미정 | roam-code: local code graph와 MCP로 coding agent context를 구조화하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — SQLite code graph, 다언어 indexing, MCP tool surface를 coding-agent code intelligence layer로 소개 |
| 아이디어 | 미정 | [논문 리뷰] AskChem — claim-centered retrieval로 과학 문헌 synthesis 만들기 | paper-review | 논문 리뷰 | | arXiv 2607.28618 — provenance가 붙은 claim 단위 retrieval, cross-paper synthesis, research agent verifier boundary 설계 |
| 아이디어 | 미정 | [논문 리뷰] GLM-RAG — Graph Language Model을 retriever로 쓰는 GraphRAG | paper-review | Agentic RAG | | arXiv 2607.28397 — graph topology와 semantic representation을 함께 쓰는 retriever, multi-hop KG QA 운영 포인트 |
| 아이디어 | 미정 | [논문 리뷰] CoMem — LLM depth를 이용한 unbounded-context memory 설계 | paper-review | AI 추론 최적화 | | arXiv 2607.28263 — 중간 layer residual state cache, fixed retrieval budget, long-context read compute trade-off |
| 아이디어 | 미정 | Serena: semantic retrieval과 editing을 MCP toolkit으로 제공하는 coding agent IDE | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — symbol-aware retrieval/editing, MCP contract, CLI coding agent용 code-intelligence layer |
| 아이디어 | 미정 | [논문 리뷰] MemTxn — agent memory update에 transaction boundary 붙이기 | paper-review | 논문 리뷰 | | arXiv 2607.27834 — source-supported update, complete-state recovery, audit 가능한 memory transaction을 agent memory 운영 패턴으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] ChronoMem — LLM agent memory를 version control과 semantic rollback으로 관리하기 | paper-review | 논문 리뷰 | | arXiv 2607.27773 — semantic diff, rollback, memory provenance, regression replay를 long-horizon assistant 설계로 해석 |
| 아이디어 | 미정 | [논문 리뷰] SWE-NFI — coding agent를 non-functional improvement로 평가하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2607.27409 — 성능·안정성·리팩터링·보안 개선 task와 verifier를 coding-agent QA 관점으로 정리 |
| 아이디어 | 미정 | amux: 병렬 Claude Code·Codex·Gemini 세션을 운영하는 open-source control plane | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — session orchestration, dashboard, failure recovery, 비용·결과 비교를 agent fleet 운영 아키텍처로 소개 |
| 아이디어 | 미정 | [논문 리뷰] TokTier — agentic LLM serving에서 tokenization state를 캐시하기 | paper-review | AI 추론 최적화 | | arXiv 2607.29678 — 긴 agent transcript의 재토큰화 비용, exact stateful tokenization, CPU/latency budget을 serving front-end 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] AgentHPOBench — LLM agent를 sequential hyperparameter optimizer로 평가하기 | paper-review | AI 평가/운영 | | arXiv 2607.29626 — 실험 예산 안에서 탐색 정책·regret·trajectory quality를 보는 scientific agent eval harness |
| 아이디어 | 미정 | [논문 리뷰] ECLoop — coding agent의 premature commitment를 막는 evidence-conditioned execution | paper-review | 개발자 AI 워크플로 | | arXiv 2607.28815 — repo evidence threshold, 탐색→수정 phase boundary, 실행 권한 게이트를 coding agent 운영법으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SpecBox — MCP sandbox scheduling으로 agent serving latency 줄이기 | paper-review | Agent/MCP 실전 | | arXiv 2607.23933 — speculative sandbox scheduling, utilization-latency trade-off, MCP runtime resource policy |
| 아이디어 | 미정 | HKUDS nanobot: self-hosted personal agent framework의 memory·MCP·multi-agent 구조 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — memory boundary, MCP tool surface, multi-agent/WebUI, deployment ownership을 framework 선택 기준으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Real-Time Detection and Repair — LLM agent 실패를 실행 중 고치기 | paper-review | AI 평가/운영 | | arXiv 2608.02464 — mid-episode agent failure detector, intervention trigger, cost-aware repair policy를 runtime QA loop로 정리 |
| 아이디어 | 미정 | [논문 리뷰] LiveMem — long-running LLM inference에서 memory state continuity 유지하기 | paper-review | 논문 리뷰 | | arXiv 2608.02515 — context window를 넘어서는 assistant/agent interaction stream에서 지속 state를 보존하는 inference-time memory 설계 |
| 아이디어 | 미정 | [논문 리뷰] SkillTrace — query-skill graph로 composable agent skill 찾기 | paper-review | Agent/MCP 실전 | | arXiv 2608.02356 — skill top-k retrieval 한계를 넘어 skill graph traversal과 composition path를 harness 운영법으로 해석 |
| 아이디어 | 미정 | [논문 리뷰] Diagnosing Search Behavior — long-horizon search agent 실패 모드 분석 | paper-review | AI 평가/운영 | | arXiv 2608.01913 — search trajectory diagnosis, evidence coverage, effort-quality curve, 실패 taxonomy 기반 research agent 평가 |
| 아이디어 | 미정 | SAF-MCP: agent 생태계 threat modeling과 MCP 보안 프레임워크 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — MCP/agent tool threat model, mitigation catalog, controls를 platform 보안 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] TurnSight — tool-integrated reasoning의 turn-level hindsight distillation | paper-review | 논문 리뷰 | | arXiv 2608.04007 — tool call별 credit assignment, self-distillation, 실패 turn 재학습을 agent RL/eval pipeline으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] PAST-Bench — personal agent의 recursive self-improvement 평가 | paper-review | AI 평가/운영 | | arXiv 2608.04003 — preferences·task history·tool routine·memory가 다음 행동 개선으로 이어지는지 보는 personal agent benchmark |
| 아이디어 | 미정 | [논문 리뷰] MAFIA — audited memory agent의 query-only memory attack | paper-review | 논문 리뷰 | | arXiv 2608.03844 — memory probing, factual injection, poisoned record persistence, audit signal 한계를 agent memory threat model로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SciRet — scientific RAG retrieval·reranking 비용 같이 재기 | paper-review | Agentic RAG | | arXiv 2608.03860 — corpus scale, retriever, reranker, compute budget trade-off를 scientific QA RAG 운영 체크리스트로 정리 |
| 발행완료 | 2026-08-06 | Qwen Code: terminal-native coding agent를 오픈소스로 운영할 때 볼 것들 | tool | 개발자 AI 워크플로 | | `content/posts/2026-08-06-qwen-code-terminal-native-coding-agent.mdx` — 자동 발행 완료, GitHub repo 기반, CLI UX, tool boundary, context collection, patch/review workflow를 coding-agent 런타임 관점으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Argus — long-horizon reasoning agent를 위한 persistent runtime | paper-review | Agent/MCP 실전 | | arXiv 2608.05144 — Manager/Planner/Engineer/Reviewer 역할 분리, durable profile, bounded mission, self-evolving runtime을 production agent harness 관점으로 분석 |
| 아이디어 | 미정 | [논문 리뷰] ABSeeker — long-horizon search agent의 credit assignment | paper-review | AI 평가/운영 | | arXiv 2608.05102 — answer-backtracked credit assignment로 search/retrieve/verify/integrate step의 학습 신호를 분리하는 agent RL 데이터 설계 |
| 아이디어 | 미정 | [논문 리뷰] Hierarchical Graph Memory — agent memory path localization과 rewrite | paper-review | 논문 리뷰 | | arXiv 2608.05095 — flat graph memory의 노이즈·충돌 누적을 path-level localization, rewrite, memory regression test로 다루는 운영 패턴 |
| 아이디어 | 미정 | [논문 리뷰] EvolveNet — collaborative harness evolution으로 agent 자가 개선하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.04968 — 모델 weight가 아니라 harness prompt/tool/verifier/recovery loop patch를 검증·rollback하는 self-improvement 운영법 |
| 아이디어 | 미정 | Whale: terminal-first DeepSeek coding agent의 prompt cache와 dynamic workflow | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — 1M context, MCP tools, prompt cache, terminal UX를 coding-agent runtime 선택 체크리스트로 정리 |
| 발행완료 | 2026-08-08 | [논문 리뷰] TRAJDEBUG — long-horizon agent trajectory에서 첫 치명 오류 찾기 | paper-review | AI 평가/운영 | | `content/posts/2026-08-08-trajdebug-critical-failure-localization.mdx` — 자동 발행 완료, arXiv 2608.06346, critical failure localization, replay, regression test를 agent observability 운영 패턴으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] The Bitter Lesson of Tool Calling: tool을 코드로 호출하면 무엇이 달라지나 | paper-review | Agent/MCP 실전 | | arXiv 2608.06370 — JSON tool call vs code-based tool orchestration, 병렬화, sandbox/eval trade-off |
| 아이디어 | 미정 | [논문 리뷰] HarnessOpt-Bench: agent 성능을 model이 아니라 harness 최적화로 보기 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.06301 — prompt/tool/control-flow/memory 최적화, verifier, rollback loop를 harness patch workflow로 해석 |
| 아이디어 | 미정 | [논문 리뷰] Selective Context Preference Optimization: RAG context를 언제 믿을지 학습하기 | paper-review | Agentic RAG | | arXiv 2608.06377 — misleading context에 강하면서 useful context는 쓰는 grounding gate와 fallback routing 설계 |
| 아이디어 | 미정 | AgenticX: Meta-Agent orchestration과 Studio를 갖춘 production multi-agent platform | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — SDK·CLI·Studio·desktop app을 묶은 multi-agent 운영 surface와 observability 체크리스트 |
| 아이디어 | 미정 | [논문 리뷰] Beyond Top-K — RAG retrieval을 해석 가능한 agentic operation으로 바꾸기 | paper-review | Agentic RAG | | arXiv 2608.06305 — chunk embedding top-k 한계를 넘어 structured document operation, provenance, tool-like retrieval을 agentic RAG 설계로 해석 |
| 아이디어 | 미정 | [논문 리뷰] AV-AIVAT — agent 평가를 anytime-valid stopping으로 74배 싸게 만들기 | paper-review | AI 평가/운영 | | arXiv 2608.06362 — fixed-budget eval 대신 confidence sequence와 anytime-valid stopping으로 episode 비용·오판 위험을 함께 제어하는 방법 |
| 아이디어 | 미정 | [논문 리뷰] NeSy-RAG — reasoning step을 검증 가능한 symbolic artifact로 꺼내기 | paper-review | Agentic RAG | | arXiv 2608.06292 — neuro-symbolic decomposition, attribution, verifier gate를 production RAG QA 패턴으로 정리 |
| 아이디어 | 미정 | waku-agent: 오후 안에 읽히는 local-first agent harness | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — loop, memory, eval boundary를 직접 읽고 고칠 수 있는 lightweight local agent framework 선택 기준 |
| 아이디어 | 미정 | yantrikdb-mcp: contradiction detection이 있는 agent persistent memory MCP 서버 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — temporal decay, contradiction detection, knowledge graph, autonomous consolidation을 MCP memory runtime으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] AgentOPSD — recursive self-distillation으로 agentic RL 안정화하기 | paper-review | AI 평가/운영 | | arXiv 2608.05987 — 실패-복구 trace를 재귀적으로 증류하는 agent self-improvement 데이터 루프와 regression gate |
| 아이디어 | 미정 | [논문 리뷰] EnvACE — world rehearsal로 환경 동역학을 내재화하는 agentic RL | paper-review | Agent/MCP 실전 | | arXiv 2608.06197 — environment model, rollout budget, failure recovery를 agent harness 설계로 해석 |
| 아이디어 | 미정 | [논문 리뷰] DataSpace — heterogeneous workspace 위의 verifiable data agent benchmark | paper-review | AI 평가/운영 | | arXiv 2608.03451 — workspace navigation, transformation, evidence artifact, verifier를 data-agent benchmark로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Activity Frames — 화면 활동을 agent memory와 replay 단위로 컴파일하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.05784 — screen event compilation, provenance, replay, regression test를 GUI agent memory 운영 패턴으로 소개 |
| 아이디어 | 미정 | engraphis: coding agent를 위한 bi-temporal local memory | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — bi-temporal history, code-aware recall, MCP surface, self-hosted UI를 coding-agent memory architecture로 소개 |
| 아이디어 | 미정 | [논문 리뷰] Comparative Agent Retrieval — 큰 skill library에서 무엇을 로드할까 | paper-review | Agent/MCP 실전 | | arXiv 2608.06196 — hybrid ranker vs typed knowledge graph, prerequisite/data-flow 기반 skill loading, agent context manager 설계 |
| 아이디어 | 미정 | [논문 리뷰] Learning Globally Reusable Skills — coding agent skill bank를 그래프로 진화시키기 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.06153 — Skill Relation Graph, compatibility/generalization gate, skill regression test를 self-evolving coding agent 운영법으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Causal Episodic Memory — 실패 수정을 다음 episode의 repair memory로 남기기 | paper-review | AI 평가/운영 | | arXiv 2608.05906 — positive/negative repair memory, failure type classifier, retrieval policy를 agent memory regression suite로 연결 |
| 아이디어 | 미정 | Opendray: self-hosted coding-agent gateway와 공유 memory layer | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — Claude Code/Codex/OpenCode gateway, REST/WebSocket, chat bridge, local-first shared memory와 runner isolation |
| 발행완료 | 2026-08-11 | [논문 리뷰] TEPA — stale memory를 철회하는 conflict-robust language agent | paper-review | 논문 리뷰 | | `content/posts/2026-08-11-tepa-revoking-stale-agent-memories.mdx` — 자동 발행 완료, arXiv 2608.07429, stale memory detection, conflict handling, temporal preference update, memory pollution regression test 설계 |
| 아이디어 | 미정 | [논문 리뷰] CoinRAG — RAG KV cache를 information nugget 단위로 재사용하기 | paper-review | Agentic RAG | | arXiv 2608.07458 — chunk-level cache reuse를 넘어 nugget extraction과 KV cache reuse를 production RAG serving layer로 해석 |
| 아이디어 | 미정 | [논문 리뷰] SkillProx — self-evolving agent skill을 proximal update로 안정화하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.07449 — textual gradient descent, proximal constraint, skill regression gate, rollback policy |
| 아이디어 | 미정 | [논문 리뷰] Fisher-R1 — 과학 가설 검정 agent를 신뢰 가능하게 학습하기 | paper-review | AI 평가/운영 | | arXiv 2608.07437 — hypothesis testing, code execution, inference error taxonomy, scientific-agent verifier 설계 |
| 아이디어 | 미정 | Deuz-SDK: durable execution·memory·hybrid RAG·MCP를 묶은 TypeScript agent framework | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — durable task, memory/RAG abstraction, MCP integration을 production agent framework 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SHE — LLM agent 안전성을 harness evolution 문제로 보기 | paper-review | Agent/MCP 실전 | | arXiv 2608.09885 — system prompt, rule bank, safety memory, tool policy를 trajectory attribution으로 진화시키는 운영 패턴 |
| 아이디어 | 미정 | [논문 리뷰] OpRAG — multi-stage RAG를 GPU-backed deterministic runtime으로 운영하기 | paper-review | Agentic RAG | | arXiv 2608.08340 — retrieval·memory·context construction·generation·index update를 deterministic runtime과 resource contract로 설계 |
| 아이디어 | 미정 | [논문 리뷰] OpenCodeReview — agent code review를 결정론적 verifier로 싸게 만들기 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.09290 — bounded tool use, diff scope, static verifier, cost-effective review loop |
| 아이디어 | 미정 | Skybridge: MCP Apps와 ChatGPT Apps를 type-safe full-stack으로 묶기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — MCP server와 app UI를 type-safe contract, React, auth/context boundary로 함께 설계 |
| 아이디어 | 미정 | Nimbalyst: 여러 coding agent 작업을 visual workspace에서 비교·관리하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — parallel coding agent session, workspace isolation, diff review, merge decision UX |
| 아이디어 | 미정 | [논문 리뷰] MESA — long-horizon agent memory의 task-adaptive evidence selection | paper-review | 논문 리뷰 | | arXiv 2608.10108 — multi-structure evidence selection, memory budget, retrieval policy, regression test를 agent memory 운영 관점으로 정리 |
| 발행완료 | 2026-08-13 | [논문 리뷰] Coding Agent Architecture — 코딩 에이전트 런타임을 구성요소로 분해하기 | paper-review | 개발자 AI 워크플로 | | `content/posts/2026-08-13-coding-agent-architecture-ark.mdx` — 자동 발행 완료, arXiv 2608.10934, context manager, tool executor, patch loop, verifier boundary를 coding-agent 비교 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] CommitKV — multi-turn agent KV cache를 lifecycle transition으로 압축하기 | paper-review | AI 추론 최적화 | | arXiv 2608.07855 — turn boundary, lifecycle-aware compression, cache quality, serving policy를 inference 운영법으로 해석 |
| 아이디어 | 미정 | opencode-swarm: OpenCode 위에 hub-and-spoke coding agent swarm 붙이기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — architect hub, specialist delegation, code generation/review handoff, OpenCode plugin 구조 |
| 아이디어 | 미정 | [논문 리뷰] Retry, Switch, or Abstain? tool failure에 강한 agent policy 만들기 | paper-review | Agent/MCP 실전 | | arXiv 2608.11977 — timeout/stale/silent failure에서 retry·switch·abstain 전략 선택과 escalation gate 설계 |
| 아이디어 | 미정 | [논문 리뷰] RippleMem — associative recollection으로 long-term agent memory 개선하기 | paper-review | 논문 리뷰 | | arXiv 2608.13334 — 분산된 interaction evidence를 연상 경로로 회상하는 memory retrieval·regression test 패턴 |
| 아이디어 | 미정 | [논문 리뷰] When Should Multi-Round RAG Stop? 검색 중단 policy 설계 | paper-review | Agentic RAG | | arXiv 2608.13237 — structured stopping judgment, retrieval reduction, first-STOP trajectory risk를 RAG budget gate로 정리 |
| 아이디어 | 미정 | [논문 리뷰] PIPES — provenance와 prior로 agent perception 보호하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.12789 — tool response provenance, trust prior, state-corruption 방어를 MCP/tool schema 설계로 연결 |
| 아이디어 | 미정 | OpenAI Agents JS: multi-agent workflow와 voice agent를 TypeScript 런타임으로 보기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — handoff, guardrail, tracing, realtime voice integration을 TS agent framework 선택 기준으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] OmniScientist — omni-modal AI scientist를 평가 가능한 workflow로 만들기 | paper-review | AI 평가/운영 | | arXiv 2608.13558 — hypothesis, tool execution, artifact provenance, reviewer/verifier loop를 research agent 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] QuoteBench — coding agent command path failure를 분리해 보기 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.13547 — shell quoting, command wrapper, execution trace, CI verifier를 harness QA 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Vero — AI agent가 formally verified repo를 만들 수 있을까 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.13522 — specification, proof generation, repository-level verification, 실패 복구 loop |
| 아이디어 | 미정 | [논문 리뷰] DARTree — diffusion draft tree로 speculative decoding 병목 줄이기 | paper-review | AI 추론 최적화 | | arXiv 2608.13524 — diffusion proposal, autoregressive verification, latency/acceptance trade-off를 serving 관점으로 설명 |
| 아이디어 | 미정 | rails-ai-context: Rails 앱 ground truth를 coding agent MCP tools로 노출하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — schema/routes/model introspection, convention grounding, agent-safe refactor workflow |
| 아이디어 | 미정 | [논문 리뷰] Beyond Final Scores — long-horizon AI R&D agent 평가는 trajectory를 봐야 한다 | paper-review | AI 평가/운영 | | arXiv 2608.13417 — final score 대신 progress gain/loss, accumulated experience, intervention point를 보는 연구 에이전트 평가 운영법 |
| 아이디어 | 미정 | [논문 리뷰] SkillShapley — agent skill의 어느 step이 성능을 만들었나 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.13173 — skill step attribution, task별 영향도, regression-prone instruction pruning과 rollback 가능한 skill library 운영 |
| 아이디어 | 미정 | [논문 리뷰] GEM — reasoning query를 retrieval embedding으로 바꾸는 generative embedding model | paper-review | Agentic RAG | | arXiv 2608.13200 — complex information need를 generative embedding/retriever-router로 번역하는 production RAG 설계 |
| 아이디어 | 미정 | AWS cli-agent-orchestrator: coding CLI agent를 tmux 격리 세션으로 조율하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — Claude Code/Kiro/Codex 병렬 실행, isolated tmux session, coordinator handoff, review/merge workflow |
| 발행완료 | 2026-08-18 | [논문 리뷰] Handover of In-Context Learning State — 세션 경계를 넘는 agent state 전달 | paper-review | 논문 리뷰 | | `content/posts/2026-08-18-handover-in-context-learning-state.mdx` — 자동 발행 완료, arXiv 2608.14528, session handover를 task-relative ICL state 전달과 resume packet 설계 문제로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SheetCompass — spreadsheet agent를 hierarchical relation graph로 평가하기 | paper-review | AI 평가/운영 | | arXiv 2608.14452 — workbook graph, column dependency, spatial layout을 data agent verifier로 쓰는 법 |
| 아이디어 | 미정 | [논문 리뷰] Knowing When to Stop — LLM 평가를 Bayesian optimal stopping으로 줄이기 | paper-review | AI 평가/운영 | | arXiv 2608.14425 — uncertainty 기반 adaptive stopping으로 agent eval·CI regression 비용 줄이기 |
| 아이디어 | 미정 | Moor: Mac 로컬 MCP control plane으로 coding agent 도구를 안전하게 묶기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — MCP server registry, policy, observability, per-agent configuration을 local gateway로 관리 |
| 아이디어 | 미정 | [논문 리뷰] GRIP — RAG에서 query dominance를 막는 evidence gate | paper-review | Agentic RAG | | arXiv 2608.16776 — information-restricted premise, evidence relevance, query dominance detector를 agentic RAG QA gate로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Quipu — agent가 쓰는 knowledge graph에 bitemporal governance 붙이기 | paper-review | 논문 리뷰 | | arXiv 2608.16813 — valid/transaction time, writer trust, write policy, rollback/audit workflow를 agent memory store 설계로 해석 |
| 아이디어 | 미정 | [논문 리뷰] ClawGym II — agent harness 위에서 black-box RL을 돌리기 | paper-review | AI 평가/운영 | | arXiv 2608.16798 — 복잡한 harness를 RL loop로 최적화할 때의 trajectory logging, reward/cost, mutation boundary |
| 아이디어 | 미정 | [논문 리뷰] TDD-Agent — 코드 생성을 test-driven reasoning loop로 만들기 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.16742 — 테스트를 사후 검증이 아니라 구현 reasoning을 움직이는 steering signal로 쓰는 coding-agent workflow |
| 아이디어 | 미정 | [논문 리뷰] Fragility of Self-Improving Agents — memory agent는 왜 순서와 분산에 약한가 | paper-review | AI 평가/운영 | | arXiv 2608.18066 — memory bank update policy, task-order sensitivity, self-improvement regression gate 설계 |
| 발행완료 | 2026-08-20 | [논문 리뷰] StagedWorkspace — knowledge-work agent에 versioned workspace가 필요한 이유 | paper-review | 개발자 AI 워크플로 | | `content/posts/2026-08-20-stagedworkspace-versioned-workspace-agents.mdx` — 자동 발행 완료, arXiv 2608.18050, parsed view/native file/diff/submission artifact를 workspace-state contract로 묶는 agent harness 설계 |
| 아이디어 | 미정 | [논문 리뷰] Chain-of-Experience — inference-time 경험으로 LLM을 계속 개선하기 | paper-review | AI 평가/운영 | | arXiv 2608.18027 — 실행 중 경험 로그, retrieval trigger, 실패-성공 trace 증류를 agent improvement loop로 정리 |
| 아이디어 | 미정 | agent-skills-hub — skills·tools·MCP 서버를 점수화해 고르는 registry 패턴 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — quality scoring, freshness, compatibility, context routing을 agent harness 운영 패턴으로 소개 |
| 아이디어 | 미정 | [논문 리뷰] SPADE — adaptive executable environment에서 self-play agent RL 하기 | paper-review | AI 평가/운영 | | arXiv 2608.19197 — self-play goal generation, executable environment, verifier drift를 agentic RL harness 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Harness Continual Learning — model parameter 밖의 agent 상태 업데이트 | paper-review | Agent/MCP 실전 | | arXiv 2608.19013 — prompt/memory/tool/skill/routing rule 변경과 regression/rollback gate를 agent 운영법으로 해석 |
| 아이디어 | 미정 | [논문 리뷰] MissDiag — incomplete KG-RAG에서 실패 원인을 진단하기 | paper-review | Agentic RAG | | arXiv 2608.18489 — sparse/outdated KG 환경에서 missing evidence diagnosis와 GraphRAG QA 설계 |
| 아이디어 | 미정 | SkillSpector — Claude Code·Codex·MCP skill supply chain을 스캔하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — agent skill 설치 전 prompt injection, exfiltration, malicious hook을 검사하는 security gate |
| 발행완료 | 2026-08-22 | [논문 리뷰] MidTool — agentic tool-use를 mid-training 데이터 합성으로 키우기 | paper-review | Agent/MCP 실전 | | `content/posts/2026-08-22-midtool-agentic-tool-use-mid-training.mdx` — 자동 발행 완료, arXiv 2608.20314, tool task 생성, trajectory 품질, verifier, generalization failure를 agent post-training 운영법으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Task-CoEvolve — harness optimization의 검증 비용 줄이기 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.20169 — adaptive validation task selection, regression risk, rollback gate를 harness CI 비용 최적화 관점으로 해석 |
| 아이디어 | 미정 | [논문 리뷰] MemTrapBench — memory가 LLM reasoning을 망치는 cognitive trap 평가 | paper-review | AI 평가/운영 | | arXiv 2608.20202 — retrieved memory가 reasoning bias와 task performance를 오염시키는지 memory regression gate로 점검 |
| 아이디어 | 미정 | [논문 리뷰] Optimal Skill Selection — bounded context에서 agent skill을 고르는 법 | paper-review | Agent/MCP 실전 | | arXiv 2608.19993 — skill utility, token cost, bicriteria guarantee를 context router와 skill loading policy로 연결 |
| 아이디어 | 미정 | codebadger — Joern CPG를 MCP로 노출해 coding agent에 data-flow 지능 붙이기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — Code Property Graph MCP, 구조/흐름 질의, 보안 리뷰·refactor workflow |
| 아이디어 | 미정 | [논문 리뷰] Task-Conditioned Least-Privilege — terminal·MCP agent의 과권한 줄이기 | paper-review | Agent/MCP 실전 | | arXiv 2608.18351 — task-conditioned least privilege routing, permission gate, audit log를 agent 보안 운영 패턴으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] LEDGER — agent 산출물을 claim-to-evidence trace graph로 감사하기 | paper-review | AI 평가/운영 | | arXiv 2608.18398 — claim extraction, tool evidence linking, review UI를 agent observability와 QA gate로 해석 |
| 아이디어 | 미정 | [논문 리뷰] From Retrieved Context to Runtime Control — edge RAG context compression | paper-review | Agentic RAG | | arXiv 2608.19535 — RAG 압축을 latency·KV cache·energy budget까지 다루는 runtime control plane으로 설명 |
| 아이디어 | 미정 | aeon — GitHub Actions 위에서 unattended coding agent 운영하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — Actions runner, self-healing skills, approval-less automation의 운영 게이트와 rollback boundary |
| 아이디어 | 미정 | [논문 리뷰] Inducing Task Models — computer-use trace를 task model로 바꾸기 | paper-review | Agent/MCP 실전 | | arXiv 2608.20319 — screenshot/mouse/keyboard trace를 auditable workflow schema로 유도해 computer-use agent의 replay·audit 기반 만들기 |
| 아이디어 | 미정 | [논문 리뷰] Agent-Friendly Documentation — coding agent는 문서를 어떻게 읽고 고치는가 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.20195 — 557개 agentic coding session과 3만+ PR 분석 기반, README/AGENTS.md를 agent context interface로 설계하는 법 |
| 아이디어 | 미정 | [논문 리뷰] Phantom Gains — self-improving LLM의 개선 착시를 측정하는 법 | paper-review | AI 평가/운영 | | arXiv 2608.20290 — frozen control과 measured null 없이 self-training gain/loss를 해석할 때 생기는 measurement artifact 점검 |
| 아이디어 | 미정 | [논문 리뷰] LLM semantic cache eviction — LFU를 이기기 어려운 이유 | paper-review | AI 추론 최적화 | | arXiv 2608.20280 — FIFO/LRU/LFU/ARC/GDSF/SISO를 같은 protocol에서 비교하고 semantic cache 운영 기준 정리 |
| 아이디어 | 미정 | blade-code: MCP와 multi-model을 갖춘 CLI coding agent 구조 읽기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — built-in tools, MCP integration, provider switching, 로컬 권한 모델을 CLI coding-agent 체크리스트로 분석 |
| 아이디어 | 미정 | [논문 리뷰] ReCache — tool-augmented agent의 KV cache를 schema 조합 단위로 재사용하기 | paper-review | AI 추론 최적화 | | arXiv 2608.19662 — tool/skill schema permutation을 고려한 KV cache reuse와 compression을 agent serving layer 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Remember, Verify, or Ask? — agent memory commit boundary 평가 | paper-review | AI 평가/운영 | | arXiv 2608.19564 — persistent memory update를 저장/검증/질문으로 나누는 clarification boundary와 memory hygiene gate |
| 아이디어 | 미정 | [논문 리뷰] Credit Without Ground Truth — executed replay로 agent credit assignment 감사하기 | paper-review | AI 평가/운영 | | arXiv 2608.19760 — judge 점수 대신 실행 replay로 step-level reward signal을 감사하는 agent RL/eval 운영법 |
| 아이디어 | 미정 | Tracely-ai: production agent failure를 CI regression test로 되돌리기 | tutorial | AI 평가/운영 | | GitHub repo 기반 — production trace clustering, hermetic replay, PR-blocking regression gate를 agent observability 다음 단계로 소개 |
| 발행완료 | 2026-08-25 | [논문 리뷰] Utility Under Attack — agent memory poisoning이 실제 효용을 얼마나 깎는가 | paper-review | AI 평가/운영 | | `content/posts/2026-08-25-utility-under-attack-memory-poisoning.mdx` — 자동 발행 완료, arXiv 2608.21230, false assertion poisoning, provenance ranking 한계, memory quarantine·repair workflow를 persistent memory agent 보안 관점으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] AID-Guard — delegated agent effect를 상태 기반 authorization으로 묶기 | paper-review | Agent/MCP 실전 | | arXiv 2608.21159 — 승인·전달·retry·commit 사이의 상태 전이를 tool gateway 권한 모델로 설계 |
| 아이디어 | 미정 | [논문 리뷰] AUSO — agent skill lifecycle을 action 단위로 최적화하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.21292 — skill internalization/formation/utilization lifecycle, selection gate, regression budget |
| 아이디어 | 미정 | [논문 리뷰] EnSI-RAG — entity-structure index로 긴 문서 QA를 안정화하기 | paper-review | Agentic RAG | | arXiv 2608.21252 — raw chunk 검색 대신 entity 관계 index, long-document QA, production RAG schema 설계 |
| 아이디어 | 미정 | agent-tool — coding agent용 MCP toolbox에 debugger·SSH·process memory 묶기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — encoding-aware file tool, DAP debugger, SSH/SFTP, process memory를 agent-safe MCP surface로 분석 |
| 아이디어 | 미정 | [논문 리뷰] InjecMEM — LLM agent memory injection 공격면 분해하기 | paper-review | AI 평가/운영 | | arXiv 2608.23471 — memory ingestion gate, provenance, quarantine, repair workflow를 agent 보안 체크리스트로 정리 |
| 아이디어 | 미정 | [논문 리뷰] CacheRouter — tool discovery와 prompt cache를 동시에 지키는 routing 구조 | paper-review | Agent/MCP 실전 | | arXiv 2608.22708 — tool schema cache locality, long-tail tool discovery, main-model isolation을 agent serving layer로 설명 |
| 아이디어 | 미정 | [논문 리뷰] MCP-Universe RL — MCP tool-use agent를 강화학습 환경으로 훈련하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.22167 — MCP server lifecycle, reward/evaluator, rollout logging을 agentic RL 운영법으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] GTA-RAG — multi-turn RAG를 graph trajectory와 RL로 개선하기 | paper-review | Agentic RAG | | arXiv 2608.22479 — graph trajectory state, evidence reward, multi-turn retrieval 튜닝 기준 |
| 아이디어 | 미정 | Instar: Claude Code agent를 scheduling·session·memory로 지속 실행하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — scheduler, session store, memory, notification boundary를 persistent coding agent runtime으로 소개 |
| 발행완료 | 2026-08-27 | [논문 리뷰] Recuris — long-horizon agent memory를 재귀적으로 진화시키기 | paper-review | 논문 리뷰 | 19 | `content/posts/2026-08-27-recuris-recursive-memory-evolution-agent-harness.mdx` — 자동 발행 완료, arXiv 2608.24876, working/experiential/skill memory 분리, failure localization, validation-gated skill update를 agent harness 운영법으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SPO++ — asynchronous agentic RL에서 rollout을 기다리지 않는 policy optimization | paper-review | AI 평가/운영 | | arXiv 2608.24870 — single-stream value estimate, token-weighted advantage normalization, async rollout 학습 비용 절감 |
| 아이디어 | 미정 | [논문 리뷰] BrowserForge — parallel browser sandbox로 web agent episode를 대량 합성하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.24848 — pixel 기반 web agent trajectory, 병렬 browser sandbox, episode quality gate와 replay verifier |
| 아이디어 | 미정 | [논문 리뷰] Crase — scholarly DeepSearch를 bounded graph exploration으로 만들기 | paper-review | AI 평가/운영 | | arXiv 2608.24809 — seed paper, 1.5-hop citation graph, entailment-pruned edge, recency-aware random walk를 research agent harness로 해석 |
| 발행완료 | 2026-08-29 | rulesync — 여러 coding agent 규칙 파일을 한 소스에서 동기화하기 | tool | 개발자 AI 워크플로 | | `content/posts/2026-08-29-rulesync-agent-rules-configuration-drift.mdx` — 자동 발행 완료, GitHub repo 기반, canonical rule source, provider-specific export, AGENTS.md/Cursor/Codex 설정 drift 방지 |
| 아이디어 | 미정 | [논문 리뷰] ProgRouter — multi-agent workflow를 progress 신호로 라우팅하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.25992 — online progress-guided orchestration, quality-cost trade-off, 조기 중단/위임 정책을 agent router 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Reassembling Distributed Risk — multi-turn agent safety를 trajectory 조건부로 보기 | paper-review | Agent/MCP 실전 | | arXiv 2608.25711 — 분산된 agent action 위험을 trajectory 단위로 재조립해 runtime monitor/tool gateway 정책으로 연결 |
| 아이디어 | 미정 | [논문 리뷰] TraceML — ML 개발 agent의 계획 실패를 human-agent trace로 분석하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.26086 — data/model/validation planning trace와 human intervention point를 ML agent 평가 harness로 정리 |
| 아이디어 | 미정 | Multi-Granularity Context-Enhanced RAG — multimodal KG-RAG에서 문맥 단위를 섞는 법 | paper-review | Agentic RAG | | arXiv 2608.25986 — entity/relation/subgraph granularity 조합과 context selection을 agentic RAG 운영 관점으로 설명 |
| 아이디어 | 미정 | Solace Agent Mesh — event-driven multi-agent orchestration을 enterprise runtime으로 보기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — event mesh, distributed workflow, agent lifecycle, enterprise integration을 multi-agent architecture로 분석 |
| 아이디어 | 미정 | [논문 리뷰] WikiSkill — agent 경험을 persistent knowledge로 컴파일하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.27454 — 경험 요약, persistent knowledge, skill evolution, regression gate를 self-improving agent harness 운영법으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SWE-Prime — coding agent trajectory는 적을수록 좋아질 수 있다 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.27449 — trajectory pruning, supervision quality, noisy successful trace 제거, coding-agent post-training 데이터셋 QA |
| 아이디어 | 미정 | [논문 리뷰] MCR-Bench — code review agent를 multi-round interaction으로 평가하기 | paper-review | 개발자 AI 워크플로 | | arXiv 2608.27442 — 단발 diff 판정이 아니라 reviewer-comment→수정→재검토 루프와 CI/verifier 통합 관점 |
| 아이디어 | 미정 | [논문 리뷰] Persona-Execution Separation — agent persona와 실행 권한을 분리하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.27427 — persona/execution trust boundary, contract bridge, audit log, governed execution runtime 설계 |
| 아이디어 | 미정 | taskuary — 업무 inbox를 coding agent 작업 큐로 바꾸는 local-first hub | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — local timeline, AI triage, approval gate, Claude Code/Codex/Gemini handoff를 개인 자동화 architecture로 소개 |
| 아이디어 | 미정 | [논문 리뷰] CritICL — 작은 모델 실패 모드로 inference-time reasoning 보강하기 | paper-review | AI 평가/운영 | | arXiv 2608.27455 — weak-to-strong failure pattern, verifier-less test-time reasoning, serving 비용/품질 trade-off |
| 아이디어 | 미정 | [논문 리뷰] TraceBench — time-series RCA agent를 통제된 simulation으로 평가하기 | paper-review | AI 평가/운영 | | arXiv 2608.27182 — controlled root-cause attribution task, parameter intervention, observability agent QA harness |
| 아이디어 | 미정 | [논문 리뷰] Weak-Model Guidance — RLVR에서 reasoning diversity를 보존하기 | paper-review | 논문 리뷰 | | arXiv 2608.27420 — entropy collapse, weak-model prefix perturbation, pass@k와 post-training 탐색 다양성 |
| 아이디어 | 미정 | wigolo — coding agent용 local-first web research MCP 서버 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — search/fetch/crawl MCP surface, local cache, privacy·rate-limit·citation hygiene를 agent web tool 설계로 정리 |
| 아이디어 | 미정 | [논문 리뷰] User-Authored Permission Policies — 비전문가가 agent 권한을 직접 쓸 수 있을까 | paper-review | Agent/MCP 실전 | | arXiv 2608.27443 — user-authored policy, language-model mediation, overreach 방어, personal agent governance |
| 아이디어 | 미정 | [논문 리뷰] Context Gets Root — LLM harness의 context 조립이 권한 상승 경로가 되는 순간 | paper-review | Agent/MCP 실전 | | arXiv 2608.27299 — context construction, privilege boundary, tool authority, pre-call sanitizer 기반 agent 보안 아키텍처 |
| 아이디어 | 미정 | [논문 리뷰] What Makes Good Agentic Data — agent 학습 데이터 품질을 ACE 렌즈로 보기 | paper-review | AI 평가/운영 | | arXiv 2608.27260 — environment·task·interaction·success signal contract, synthetic trajectory QA, reward/evaluator alignment |
| 아이디어 | 미정 | mcp-mesh — MCP·A2A·REST를 K8s-native distributed agent runtime으로 묶기 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — dynamic dependency injection, auto-failover, Kubernetes 운영 경계를 production agent framework 선택 기준으로 정리 |
| 아이디어 | 미정 | [논문 리뷰] SARA — tool output이 command로 변할 때 runtime authorization 분리하기 | paper-review | Agent/MCP 실전 | | arXiv 2608.27146 — action induction과 execution authority 분리, action provenance, tool gateway authorization gate 설계 |
| 아이디어 | 미정 | [논문 리뷰] GraphMemix — multimodal agent memory를 query-aware evidence forest로 만들기 | paper-review | 논문 리뷰 | | arXiv 2608.26983 — schema/semantic relation 기반 evidence forest, utility-cost trade-off, multimodal memory retrieval 운영법 |
| 아이디어 | 미정 | [논문 리뷰] DuMateBench — 실제 user session으로 autonomous agent benchmark 만들기 | paper-review | AI 평가/운영 | | arXiv 2608.26546 — workspace state와 pre-solution history를 보존한 production-fidelity agent benchmark 설계 |
| 아이디어 | 미정 | AgentEval: .NET 생태계용 agent evaluation toolkit | tutorial | AI 평가/운영 | | GitHub repo 기반 — Microsoft Agent Framework/.NET 서비스에서 tool usage validation, RAG metric, stochastic eval, CI regression gate 운영 |
| 아이디어 | 미정 | [논문 리뷰] ContextPilot — fine-grained RL로 agent context를 능동 관리하기 | paper-review | 논문 리뷰 | | arXiv 2608.28476 — retrieve/integrate/drop policy, context budget, long-horizon task regression gate |
| 아이디어 | 미정 | [논문 리뷰] Fidelity Is Not Enough — agentic datasheet extraction의 dispatch-level 계측 | paper-review | AI 평가/운영 | | arXiv 2608.28439 — tool dispatch와 evidence path 계측, silent tool disabling 탐지 |
| 아이디어 | 미정 | [논문 리뷰] CamoDocs — camouflage document로 RAG poisoning을 숨기는 공격 | paper-review | Agentic RAG | | arXiv 2608.28389 — corpus ingestion, retrieval audit, answer influence attribution, quarantine workflow |
| 아이디어 | 미정 | [논문 리뷰] PersonaForge — agentic system을 위한 현실적인 multi-turn user simulation | paper-review | AI 평가/운영 | | arXiv 2608.28378 — 불완전 의도, 수정 피드백, session realism을 user simulator/eval harness로 설계 |
| 아이디어 | 미정 | ccboard: Claude Code 세션·비용·hooks·MCP를 한 화면에서 관찰하기 | tutorial | 개발자 AI 워크플로 | | GitHub repo 기반 — TUI/Web dashboard, session cost, hooks, MCP server visibility를 coding-agent observability로 정리 |
| 아이디어 | 미정 | [논문 리뷰] Aspire — vague goal에서 self-evolving agent를 만드는 법 | paper-review | AI 평가/운영 | | arXiv 2608.31111 — 목표 해석, capability gap 진단, 학습 과제 생성, 개선 검증을 self-improvement harness로 정리 |
| 아이디어 | 미정 | [논문 리뷰] S3Gym — self-testing과 self-judging으로 agent를 개선할 수 있나 | paper-review | AI 평가/운영 | | arXiv 2608.31100 — self-test generation, self-judge calibration, improvement signal, regression guard |
| 아이디어 | 미정 | [논문 리뷰] Adaptive Structuring — 비정형 데이터를 token-efficient agent substrate로 바꾸기 | paper-review | Agentic RAG | | arXiv 2608.31082 — 비정형 문서를 evidence table/structured substrate로 바꿔 token cost와 tool dispatch 비용 줄이기 |
| 아이디어 | 미정 | Gram: MCP·Skills·agent gateway를 조직 단위로 보안·배포하는 스택 | tutorial | Agent/MCP 실전 | | GitHub repo 기반 — API/MCP 연결, policy, observability, skill distribution boundary를 platform architecture로 소개 |
| 아이디어 | 미정 | [논문 리뷰] B-MEM — skill을 꺼내 쓰기 전에 belief로 검증하는 agent memory | paper-review | Agent/MCP 실전 | | arXiv 2612.16400 — procedural skill retrieval, belief-grounding, 상태 불일치 skill 차단, Skills 설계 비교 |
| 아이디어 | 미정 | [논문 리뷰] GoodCodeBench — 테스트 통과 말고 유지보수성으로 coding agent 평가하기 | paper-review | AI 평가/운영 | | arXiv 2612.07307 — 실제 PR 리뷰 기반 과제, maintainability 채점, 내부 eval harness 적용 |
| 아이디어 | 미정 | [논문 리뷰] LatentCommBench — multi-agent는 텍스트 대신 hidden state로 대화해야 하나 | paper-review | Agent/MCP 실전 | | arXiv 2612.03355 — text vs latent 통신 이득 조건, 실패 모드, multi-agent 설계 함의 |
| 아이디어 | 미정 | [논문 리뷰] Async Attention — KV cache를 기다리지 않는 long-context decoding | paper-review | LLM 추론 | | arXiv 2612.13771 — 지연 attention, layer 파이프라인 overlap, KV offloading과의 조합 |
| 아이디어 | 미정 | [논문 리뷰] Mark Now, Sweep Later — prefix cache를 깨지 않는 agent context 편집 | paper-review | LLM 추론 | | arXiv 2612.28038 — tool result 정리 타이밍, cache 무효화 비용, harness compaction 전략 비교 |
| 아이디어 | 미정 | [논문 리뷰] 에이전트를 더 붙이면 무엇을 얻나 — single vs multi-agent 통제 비교 | paper-review | Agent/MCP 실전 | | arXiv 2612.28759 — 동일 예산 비교, 이득 나는 과제 유형, multi-agent 도입 판단표 |
| 아이디어 | 미정 | [논문 리뷰] Delegation Is the Attack Surface — coding agent prompt injection은 위조 문제 | paper-review | Agent/MCP 실전 | | arXiv 2612.26127 — 위임 범위와 순응 스위치, 문구 필터 한계, 권한 분리 방어 체크리스트 |
| 아이디어 | 미정 | [도구 소개] Ageval — 수 시간짜리 agent를 평가하는 durable eval harness | tutorial | AI 평가/운영 | | arXiv 2612.28044 — 상태 영속화·재개, 모델/harness/환경 분리, 기존 eval 도구 비교 |
| 아이디어 | 미정 | [논문 리뷰] RSIBench — agent는 자기 harness를 스스로 개선할 수 있나 | paper-review | AI 평가/운영 | | arXiv 2612.41450 — 가중치 고정 harness 개정 루프, 효과 있는 변경 유형, 일반화 |
| 아이디어 | 미정 | [논문 리뷰] Cross-Carrier Composition Attacks — skill·memory·MCP 조합 공격면 | paper-review | Agent/MCP 실전 | | arXiv 2612.41397 — 개별 심사 통과 컴포넌트 조합 위반, CrossCraft, 조합 단위 방어 |
| 발행완료 | 2026-12-28 | [논문 리뷰] 그래프 DB 없는 GraphRAG — triplet 이중 인덱스 | paper-review | RAG 논문 리뷰 시리즈 | `content/posts/2026-12-28-graphrag-without-graph-database-dual-index.mdx` | arXiv 2612.40121 — 한국어 고객지원 코퍼스, inline vs 별도 인덱스, 하이브리드 검색 |
| 아이디어 | 미정 | [논문 리뷰] 토큰 예산 아래 대화 메모리 검색 — 무엇이 효과적인가 | paper-review | Agent/MCP 실전 | | arXiv 2612.40094 — 후보 풀·rerank·표현 분리 측정, 예산별 설계 체크리스트 |
| 발행완료 | 2026-09-01 | [논문 리뷰] SARA — tool output이 command가 될 때 권한을 분리하는 법 | paper-review | Agent/MCP 실전 | | `content/posts/2026-09-01-sara-runtime-authorization-tool-agents.mdx` — 자동 발행 완료, arXiv 2608.27146, action induction과 execution authority 분리, Action Probe, No-History-Promotion, side-effect tool authorization gate 설계 |



> 2026-05-30~06-04 슬롯은 배포 환경 이해하기 시리즈를 5/12~5/17로 압축 발행하면서 비워짐. 다음 sprint에서 새 글로 채움.

## 작성 마일스톤 _(매일 cadence — "주말 sprint" 룰)_

> 매주 **토·일** 에 다음 주(월~일) 7편을 batch 처리. 토요일 = 7편 초안, 일요일 = 검토 · `draft` 제거 · `예약` 등록. 평일은 발행 결과 확인 + 다음 sprint outline 수집만.

### 첫 주만 압축 모드 _(2026-05-14 목 ~ 2026-05-17 일)_

5/18 발행 첫날까지 4일밖에 없어 D-7 못 맞춤. 4일 안에 다음 6편(5/18~5/24)을 압축 작성 (Git 3편은 이미 발행됨). **5/23(토) 부터 정규 sprint 진입.**

| 발행일 | 글 | 작성 가이드 |
| --- | --- | --- |
| 2026-05-18 (월) | SEO 마감 | 이미 `작성중` (PR #14) — 5/17(일)까지 검토·예약 완료 |
| 2026-05-19 (화) | RAG 3 | ⚠️ **후보 논문 확정 먼저** → 압축 작성 (`5/15~17` 안에 1편 통째로) |
| 2026-05-20~24 | Git 4 / Attention 마무리 / Git 5 / Harness 1편 / Git 6 | 정상 D-7 가능 — 5/14 부터 매일 1편 초안 |

### 정규 sprint _(2026-05-23 토 부터)_

5/23~24 sprint = 5/25~31 발행분(RPG / Git 7 / Harness 2 / Git 8 / Wiki / 신규 study / 프로젝트 후기) 책임. 이후 매 주말 동일 패턴.

## 시리즈 로드맵

### 블로그 만들기 — 진행 중 (2/3 발행)
1. ✅ Giscus 댓글 사전 설정 — `2026-05-10-giscus-comments-setup`
2. ✅ Google Search Console 등록 — `2026-05-11-google-search-console-github-pages`
3. ⬜ SEO 마감 — OG 이미지(`opengraph-image`) / RSS 점검 / JSON-LD `Article`
4. ⬜ _(옵션)_ 배포 자동화 — 빌드 캐시, PR 프리뷰 (Actions 기초는 Git 7편에서)
5. ⬜ _(옵션)_ 글쓰기 워크플로 — `/new-post`·`/review-post` 스킬, 이미지 파이프라인, frontmatter 규칙

### Git 시리즈 — 입문 끝, 심화 코스 예정 (Pro Git 기반)
상세 아웃라인 + 편별 실무 팁: `docs/superpowers/specs/2026-05-11-git-series-design.md`
(각 편에 `## 실무에서 — 알아두면 좋은 것들` 섹션: alias·유용한 config·`gh` CLI·rerere/autosquash·"방금 망쳤을 때" 처방 등)
1. ✅ Git 시작하기 — 명령어 9개 — `2026-02-26-git-basics`
2. ✅ 혼자 써도 따라야 할 Git Convention — `2026-03-05-git-convention`
3. ✅ 브랜치, 제대로 — `2026-05-25-git-branching` (ch.3.1–3.4)
4. ⬜ merge냐 rebase냐 (ch.3.5–3.6)
5. ⬜ 리모트와 협업 — fetch/pull/push (ch.2.5, 3.5)
6. ⬜ 되돌리기 총정리 — reset/revert/restore/reflog/stash (ch.2.4, 7.3, 7.7)
7. ⬜ GitHub 활용 — fork/PR/issue/Actions 맛보기 (ch.6)
8. ⬜ _(옵션)_ Git 내부 — `.git` 디렉토리 (ch.10)

### Attention 이해하기 — 완료 (5편 + 1 논문리뷰)
- ✅ Q·K·V → 3 attentions → positional encoding → layernorm/residual → FFN 까지 옴.
- ✅ [논문 리뷰] DeepSeek-V4로 마무리 — Hybrid Attention · KV Cache 최적화

### 논문 리뷰 시리즈 — 진행/예약 중
**Part 1: AI 엔지니어 필독 10개 논문** (3편 예약)
1. ⬜ 기초 아키텍처: Attention, VAE, GANs — `2026-06-05-ai-essential-papers-1-foundations`
2. ⬜ NLP 혁명과 멀티모달: BERT, GPT, ViT, DDPM — `2026-06-06-ai-essential-papers-2-nlp-multimodal`
3. ⬜ 실무 적용과 학술 생태계: RAG, LoRA, PEFT — `2026-05-25-ai-essential-papers-3-practical-applications`
- 핵심: Nature/Science 아닌 **arXiv → 산업 적용** 생태계

**Part 2: RAG 깊이 있게** (3편 진행)
- ✅ Seismic (sparse retrieval)
- ✅ Enterprise RAG Benchmark
- ⬜ Code as Agent Harness (에이전트 설계) — `2026-05-21-code-as-agent-harness-review`

**Part 3: 기타 최신 논문**
- ✅ DeepSeek-V4 (Hybrid Attention·KV Cache 최적화)
- 다음 후보:
  - 

### 프롬프트 최적화 시리즈 — 일단락 (3편: MetaSPO / GEPA / 비교)
- 새 기법·논문 나오면 추가편으로.

### 배포 환경 이해하기 — 완료 (6편)
기초부터 실무까지: Container → Kubernetes → AWS → 배포 전략 → GitOps/CI-CD → 모니터링
1. ✅ Container와 Docker 기초 — `2026-05-30-docker-container-basics` (Image·Container·Registry)
2. ✅ Kubernetes 핵심 (Pod · Service · Deployment)
3. ✅ AWS 핵심 서비스 (EC2 · S3 · RDS · VPC)
4. ✅ 배포 전략 (Blue-Green / Canary / Rolling)
5. ✅ GitOps와 CI/CD (GitHub Actions → Kubernetes)
6. ✅ 모니터링·로깅 (Prometheus / ELK Stack)

### Harness 만들기 — 예정 (2편)
대상: `harness/braincrew` — Claude Code 를 위한 multi-agent orchestration harness.
1. ⬜ 왜 만들고 어떻게 짰나 — 25 skills · 24 agents · 36 rules · 21 hooks · 15 commands 의 역할 분리. **skill description 은 매 turn 주입** vs **path-gated rule** 의 boundary 가 핵심 설계 결정.
2. ⬜ 듀얼 메모리 + `sy` CLI — global `~/.sy/memory/` (user·tech·lesson·feedback) ↔ project `.sy-memory/` (arch·decision…). `sy` 가 `claude --plugin-dir` 로 부팅하는 한 줄짜리 글로벌 진입점.
- _(옵션 후속)_ skill 작성법 · agent 디자인 패턴 · hook 트리거 카탈로그.

### 단편 (project)
- **RPG 포트폴리오 만들기** — `harness/public-portfolio`. Top-down 픽셀 RPG 형식의 인터랙티브 이력서. Kaboom.js 3000 + No-Build (단일 HTML + ES Modules + CDN). NDA 보호용 `PUBLIC_MODE` 한 줄 토글 마스킹 메커니즘 (`game/data/redaction.js`) — 회사명·KPI·스크린샷이 자동 일반화. Live: `seongyeon1.github.io/portfolio-rpg/`.
- **Braincrew Wiki — 제작기** — `harness/braincrew-wiki`. [Karpathy LLM-wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) 패턴을 팀 단위로 확장. Obsidian 또는 `/bc-wiki-add` 로 `raw/` 에 자유 메모 → GitHub Action (`wiki-curator`) 이 정제된 위키 페이지 PR 자동 생성 → `main` push 시 Vercel 배포. Next.js 16 + Bun. **사람 vs AI 의 git author 분리** 가 핵심.

### 완료/유지보수 모드 시리즈
- Markdown 시리즈 · 리눅스 명령어 시리즈 — 필요할 때 보강편만.

## 아이디어 풀 _(일정 미정 — 떠오르면 그냥 한 줄씩 적기)_

- _(현재 비어 있음 — 직전 항목들은 위 백로그·시리즈 로드맵으로 이동)_

## 발행 전 체크리스트 _(요약 — 자세히는 `/review-post`)_

- [ ] frontmatter: `title` / `date` / `category` / `tags` / `summary` 채움, **`draft` 제거**
- [ ] `summary` 150자 이내 + 본문 요약과 일치
- [ ] 첫 헤딩이 `##`
- [ ] 코드블록 언어 명시 / 이미지는 `<Figure>` 또는 `next/image`
- [ ] 시리즈면 `seriesOrder` + 이전·다음 편 연결 자연스러운지
- [ ] `paper-review`면 `<Paper>` 컴포넌트
- [ ] `npm run build` 통과
