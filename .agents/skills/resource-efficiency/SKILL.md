---
name: resource-efficiency
description: Diagnose concrete disk, build-cache, CPU, memory, I/O, transfer or generated-artifact waste; safely reclaim resources; or proactively optimize a development environment or cache configuration. Not for routine builds, tests or implementation without a resource decision.
---

# Resource Efficiency

Layer: **Practice**. Preserve quality, reproducibility, changes and authority.

1. Reuse fresh scoped observations; narrow before scanning. Identify the actual bottleneck.
2. Classify target: ACTIVE (positive use evidence), PROTECTED (durable/required), RELEASABLE (positive release evidence), UNKNOWN (insufficient evidence).
3. Read the primary route. Start with one reference, at most two for initial triage; add only for a specific unresolved question.
4. Compare keep, configuration change, selective reclaim and no action. Verify outcome and preservation.
5. When capacity is the bottleneck and the work can run elsewhere, apply [execution placement](https://github.com/rebuildup/aude-skills/blob/main/organization/execution-placement.md): required capabilities, observed capacity on that device including the job's own consumption, then explicit alternative, wait or blocked. A device below its operating margin is not a candidate for new heavy work.

## Safety

- Tier 1: bounded read-only observation.
- Tier 2: narrowly scoped authorized change to releasable/regenerable target. Verify owner, release condition, regeneration cost and current state immediately before mutation. Coordinate/isolate if another actor can claim it.
- Tier 3: durable/shared data, unknown ownership, broad cleanup, external process stops or system/security changes. No mutation without applicable explicit authority and protection conditions.
- Release evidence: own completed resource, authoritative manager release, applicable retention policy or scoped owner instruction; none overrides conflicting evidence. No process, age or clean Git status is not proof of release. Protect ignored assets, unpublished commits, deployed binaries and audit evidence.
- UNKNOWN: finish independent safe work; return Safe Proposal with target, observed size (not guaranteed reclaim), risk/rebuild cost, bounded command, missing evidence or authority. Ask only for unresolved decisions when needed. No mutation or claim of reclamation.

## Route

| Decision | Canonical source |
| --- | --- |
| Disk, filesystem, Docker storage | [storage](references/storage-management.md) |
| Build artifact / dependency cache | [build artifacts](references/build-artifacts.md) |
| Worktree cleanup / Cargo worktree layout | [worktree-workflow](https://github.com/rebuildup/aude-skills/blob/main/skills/worktree-workflow/SKILL.md); storage for size only |
| Toolchain, SDK, tool configuration | [dev tools](references/dev-tools.md) |
| Single build/test CPU, memory, I/O | [compute](references/compute-time.md) |
| SSH, port, local service, transfer | [connectivity](references/connectivity.md) |
| Media, log, evidence | [generated media](references/generated-media.md) |
| Execution location, capacity and load placement across devices | [execution placement](https://github.com/rebuildup/aude-skills/blob/main/organization/execution-placement.md) |

Agent fan-out: [parallel-orchestration](https://github.com/rebuildup/aude-skills/blob/main/skills/parallel-orchestration/SKILL.md); required verification: [quality-gate](https://github.com/rebuildup/aude-skills/blob/main/skills/quality-gate/SKILL.md); agent recovery: [agent-recovery](https://github.com/rebuildup/aude-skills/blob/main/skills/agent-recovery/SKILL.md). Load only for relevant decisions. If optional peer absent, resolve its canonical adopted revision or defer that operation. res is optional; its commands belong to its own docs. Distinguish observed, documented, estimated and unknown evidence. No blanket deletion, shared mutable targets, weaker security or skipped gates.

Temporary writes and reclamation obey [project-local .tmp contract](https://github.com/rebuildup/aude-skills/blob/main/skills/onboarding/references/temporary-artifacts.md). Existing host-managed hygiene and budgets remain authoritative; a warning is not release evidence.
