#!/usr/bin/env bash
set -euo pipefail

cap=.tmp/ui-captures
mat=docs/design/ph-launch-2026-12/materials
mkdir -p "$mat"

cp "$cap/week-morning.png" "$mat/views/tastileWeekMorning.webp"
cp "$cap/week-evening.png" "$mat/views/tastileWeekEvening.webp"
cp "$cap/tasks.png" "$mat/views/tastileTasksDesktop.webp"
cp "$cap/tasks-mobile.png" "$mat/views/tastileTasksMobile.webp"
convert "$cap/tasks-mobile.png" -crop 920x1760+40+20 +repage "$mat/views/tastileTasksMobileList.webp"
convert "$cap/tasks-mobile.png" -crop 780x270+210+1470 +repage "$mat/crops/tastilePromptCardCrop.webp"
convert "$cap/week-morning.png" -crop 2560x2000+640+0 +repage "$mat/crops/tastileWeekMorningHeroCrop.webp"
convert "$cap/week-evening.png" -crop 2360x2000+840+0 +repage "$mat/crops/tastileWeekEveningHeroCrop.webp"
convert "$cap/week-morning.png" -crop 2740x1300+460+140 +repage "$mat/crops/tastileWeekLanguageCrop.webp"
convert "$cap/week-evening.png" -crop 2240x96+960+0 +repage "$mat/crops/tastileExecutionBarCrop.webp"
convert \( "$cap/week-evening.png" -crop 620x96+1000+0 +repage \) \( "$cap/week-evening.png" -crop 370x96+2610+0 +repage \) +append "$mat/views/tastileExecutionBarCompact.webp"
convert "$cap/quickcreate-recurring.png" -crop 1152x1380+2048+0 +repage "$mat/crops/tastileRecurringAuthoringCrop.webp"
convert "$cap/quickcreate-v2-result.png" -crop 1152x1800+2048+0 +repage "$mat/crops/tastileV2FullCrop.webp"
convert "$cap/quickcreate-v2-adopted.png" -crop 1152x1120+2048+240 +repage "$mat/crops/tastileV2AdoptedCrop.webp"
