# Storage diagnosis

| Symptom | First check |
| --- | --- |
| Full volume | Free space and scoped inventory |
| Deletion did not reclaim space | Open files, snapshots, virtual disks |
| Slow WSL build | Source and artifact filesystem |
| Docker growth | Docker inventory below |

## Volume and path

**Apply / forbid:** Do not scan every drive or follow mounts/symlinks blindly.
**Check:** Prefer fresh inventory. POSIX: `df -h <path>`, `du -sh <path>`, `df -i` where supported. Windows: `Get-Volume`, scoped installed disk inventory. Distinguish logical length, allocated blocks, shared extents and actual reclaimable bytes.
**Act:** Classify consumers under SKILL.md safety rules. Build cache -> [build artifacts](build-artifacts.md); worktree lifecycle -> [worktree-workflow](https://github.com/rebuildup/aude-skills/blob/main/skills/worktree-workflow/SKILL.md). UNKNOWN -> Safe Proposal.
**Verify / cost:** Recheck same volume and target; avoid additional scans once sufficient.

## Linux / WSL2

**Apply / forbid:** Linux-native frequent Git/build/watch operations across Windows-mounted filesystem; no automatic live-worktree relocation.
**Check:** `pwd`, `df -h .`, `findmnt -T .` where available. Compare representative workload on each filesystem. Linux `lsof +L1` if available/permitted for deleted-open files; absence is not proof. Compare guest free space against host volume and actual VHDX allocation.
**Act:** Prefer Linux filesystem for Linux-native tasks; keep native Windows workloads native. VHDX shrink/migration is Tier 3: version-verified procedure, backup and explicit authority. Diagnose Defender cost using official Performance Analyzer, not blanket exclusions.
**Verify / cost:** Compare wall time and host/guest space separately; account for transfer and rebuild.

## Docker storage (single owner)

**Apply / forbid:** Docker is observed consumer. Unattached volumes can contain irreplaceable data; never blanket-prune volumes.
**Check:** `docker context show`, `docker system df -v`, `docker ps -a`, `docker volume ls`; `docker buildx du` if supported. Check actual builder, references, ownership and retention.
**Act:** Installed-version supported targeted cache/image cleanup only for confirmed releasable objects. No default `docker system prune -a`.
**Verify / cost:** Recheck free space, required services and durable data; account for pulls/rebuilds.

## Other platform diagnosis

macOS: `tmutil listlocalsnapshots /` where supported; APFS snapshots may retain blocks, do not delete by default. Windows sharing violations: identify handles via approved Resource Monitor or installed Sysinternals Handle; never terminate unknown owners. OS-specific mutation procedures require verified version and authority.

Sources to verify: [WSL](https://learn.microsoft.com/en-us/windows/wsl/filesystems), [disk](https://learn.microsoft.com/en-us/windows/wsl/disk-space), [Defender](https://learn.microsoft.com/en-us/defender-endpoint/performance-analyzer-reference), [Docker](https://docs.docker.com/engine/manage-resources/pruning/), [APFS snapshots](https://support.apple.com/en-us/102154).
