# 云隙穿针 Skyneedle

一个单文件、离线可玩的 Canvas 2D 飞行游戏骨架，入口是 [`game/index.html`](game/index.html)。页面无外部依赖，直接用浏览器打开即可运行。

## 玩法

- 按住空格、鼠标左键或触摸画面：飞机下压俯冲。
- 松开：飞机拉升。
- 让飞机穿过前方发光的金色目标环，获得分数与连击。
- 撞地或漏掉目标环会失速坠落；死亡后单触画面即可重开。
- 右下仪表显示高度、速度、航向；中间显示分数、连击与历史最佳。

前 3 秒会生成一枚靠近航线的保底目标环，之后环会逐渐变窄、速度逐渐升高。游戏画面使用 Canvas 假透视绘制天空、雪山、海岸、水面、绿色地形网格、跑道、云朵、飞机、目标环和粒子效果。

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/roserosie010820-pixel/skyneedle-flight-game/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/roserosie010820-pixel/skyneedle-flight-game/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

Built for the [make.fun bounty](https://make.fun/bounty/best-flight-game-20261219-1200). Run: open `game/index.html` in a browser.
