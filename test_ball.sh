#!/bin/bash
export VOLCENGINE_AK="AKLTY2I4MmIxNDU5NGVlNDM2Njg5NjczYzU1ZGY4MzMyZTg"
export VOLCENGINE_SK="WVRoaU1EVmxaalEyTlRWaE5ERTNZV0UxTnpZd09UTmxOV0l3WmpGaFlUaw=="
cd ~/.openclaw/skills/jimeng-ai
npx ts-node scripts/text2image-fixed.ts "球，简洁清晰的球示意图，扁平化设计，纯色背景，主体居中，适合儿童识字卡片" --version v40 --ratio 1:1 --count 1 --output /Users/dongclaw/Documents/trae_projects/word-game/images
