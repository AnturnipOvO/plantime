# Plantime 部件贴图规格

后期新增或更换贴图，**只需改 `parts.config.js` + 把图片放进本目录**，不需要改 `index.html` 的业务逻辑。

## 目录结构

```
assets/parts/
├─ frame/    沙漏外轮廓
├─ water/    水体与波浪
├─ pot/      花盆明暗面
├─ soil/     土壤带
├─ plant/    植物（按 花朵id_阶段.png 命名）
├─ drop/     下落水滴
└─ icons/    各功能图标
```

## 各部件贴图尺寸

SVG 内部件坐标基于沙漏的 `viewBox="0 0 300 470"`，引擎会把图片按 `contain` 缩放并放到指定矩形内。

| 插槽      | 目录       | 推荐图片尺寸        | SVG 放置矩形 (x, y, w, h)   | 绘制要求                                      |
| ------- | -------- | ------------- | ----------------------- | ----------------------------------------- |
| `frame` | `frame/` | **300 × 470** | `0, 0, 300, 470`        | 透明底，只画外轮廓线；颈部 `x=140~160, y=244` 必须留断口    |
| `water` | `water/` | **248 × 218** | `26, 26, 248, 218`      | 上杯内壁水体区，透明底；静态图会替换掉动态波浪                   |
| `pot`   | `pot/`   | **248 × 218** | `26, 244, 248, 218`     | 下盆壁块面；不要画土壤（土壤是独立插槽）                      |
| `soil`  | `soil/`  | **244 × 64**  | `28, 398, 244, 64`      | 土壤带，位于花盆底部内侧                              |
| `plant` | `plant/` | **84 × 108**  | 局部 `-42, -104, 84, 108` | 以底部中央 `(0,0)` 为锚点向上生长；文件名 = `花朵id_阶段.png` |
| `drop`  | `drop/`  | **40 × 52**   | CSS 显示为 `10 × 13`       | 下落水滴，建议 2× 高清透明 PNG                       |
| `icons` | `icons/` | **128 × 128** | 自动 `contain` 到各按钮       | 方形透明 PNG；各按钮实际显示尺寸见下表                     |

图标插槽的实际显示尺寸：

| 图标键                 | 对应位置              | 显示尺寸           |
| ------------------- | ----------------- | -------------- |
| `gear`              | 标题「养花种草」左侧齿轮      | 30 × 30        |
| `brand`             | 水滴螺旋设置图标          | 34 × 42        |
| `wallet`            | 右上角钱包底图（数字仍由代码绘制） | 64 × 38        |
| `shop`              | 左侧商店按钮            | 42 × 42        |
| `dex`               | 右侧图鉴按钮            | 42 × 42        |
| `durUp` / `durDown` | 胶囊右侧时长调节上下三角      | 22 × 11        |
| `play`              | 沙漏颈部八边形播放键底座      | 60 × 60（SVG 内） |

> 播放/暂停的三角与双竖条状态图标仍由代码绘制，保证运行状态始终可辨。

已放入 `gear`（`assets/parts/icons/gear.png`，蓝色齿轮，对应标题左侧设置入口）与 `brand`（`assets/parts/icons/brand.png`，蓝色水滴 + 字母 L，对应品牌图标），均为 128 × 128 透明 PNG；加载成功后替换对应的内置矢量，失败则回退。其余图标插槽仍留空，使用内置矢量。贴图按 `object-fit:contain` 缩放，不变形。

## 植物阶段与花朵 id

阶段：`0` 嫩芽 · `1` 花苞 · `2` 花朵 · `3` 繁花（黄桃显示为 `0` 奶蛋 · `1` 奶蛙 · `2` 捧腹 · `3` 蛙群；黑猫显示为 `0` 一团 · `1` 一只 · `2` 一滩 · `3` 一堆；但贴图键名仍用数字）。**只需提供 0 / 1 / 2 三张贴图**；繁花 `3` 不单独制作——引擎会复用该花的 `2`（花朵）贴图，按 9 组 `[x, y, 缩放, 镜像]` 缩放镜像叠成九株，并给每株加白色描边。

花朵 id：`oxalis`（三叶酢浆草）· `sunflower`（向日葵）· `tulipa`（郁金香）· `yellowpeach`（黄桃，需兑换码 `YellowPeach` 开启商店显示）· `blackcat`（黑猫）

例如想给三叶酢浆草换贴图，放 `plant/oxalis_0.png`、`oxalis_1.png`、`oxalis_2.png`（各 84×108 透明 PNG），并在 `parts.config.js` 中写：

```js
plant: {
  'oxalis_0': 'assets/parts/plant/oxalis_0.png',
  'oxalis_1': 'assets/parts/plant/oxalis_1.png',
  'oxalis_2': 'assets/parts/plant/oxalis_2.png'
}
```

繁花会自动复用 `oxalis_2.png` 生成，无需 `oxalis_3.png`。当前已放入 `oxalis_0/1/2.png`、`sunflower_0/1/2.png`、`tulipa_0/1/2.png`、`yellowpeach_0/1/2.png`、`blackcat_0/1/2.png`（共 15 张，168×216，引擎按 84×108 的框 contain 缩放）。

**备选矢量**：`index.html` 不再为任何花种维护专属矢量，只保留一套通用的嫩芽 / 花苞 / 花朵备选矢量（`fallbackSprout()` / `fallbackBud()` / `fallbackBloom()`，统一由 `fallbackPlantMarkup(stage)` 输出）。当贴图路径留空、文件缺失或格式错误时，主画面由 `probePlantSrc()` 预检后换成这套矢量；商店卡片与图鉴缩略图也复用同一份贴图（繁花同样复用 `_2` 九株），加载失败或格式错误时由 `wireThumbImgs()` 换成同一套备选矢量。

## 换肤完整配置步骤

换肤有两种做法：**只换贴图**（不用改 `index.html`）和 **新增一款外观**（配色 + 可选贴图）。

### 场景一：给现有外观换贴图

现有外观 id：`celadon`（青瓷）· `sunset`（落日）· `midnight`（夜阑）· `mint`（薄荷）。

1. **准备图片**：按上方尺寸表做透明底 PNG。建议一套做齐 `frame` / `water` / `pot` / `soil`，也可以只做其中几件。
2. **放进目录**，例如给「落日」做一套：
   ```
   assets/parts/frame/sunset.png
   assets/parts/water/sunset.png
   assets/parts/pot/sunset.png
   assets/parts/soil/sunset.png
   ```
3. **改 `parts.config.js` 的 `skinOverrides`**：
   ```js
   skinOverrides: {
     'sunset': {
       frame: 'assets/parts/frame/sunset.png',
       water: 'assets/parts/water/sunset.png',
       pot:   'assets/parts/pot/sunset.png',
       soil:  'assets/parts/soil/sunset.png'
     }
   }
   ```
4. **强制刷新** `Ctrl+F5`，进商店切到「落日」查看。

想给图标或水滴也做专属贴图，在同一对象里继续加 `drop: '...'` 或 `icons: { shop: '...' }` 即可。

### 场景二：新增一款外观

1. **在 `index.html` 的 `SKINS` 数组加一条**（唯一需要改核心文件的地方）：
   ```js
   { id:'sakura', name:'樱雪', stroke:'#C96B8E',
     w1:'#FFE4EE', w2:'#F7A8C4', w3:'#E880A8',
     pot1:'#F6E3E8', pot2:'#E8C4CE', pot3:'#D6A5B4',
     soil1:'#9B6E7B', soil2:'#7E5462', soil3:'#63404C',
     price: 5 },
   ```
   字段对应关系：
   | 字段                          | 作用                                |
   | --------------------------- | --------------------------------- |
   | `id`                        | 唯一英文小写标识，用于存档和 `skinOverrides` 的键 |
   | `name`                      | 商店中显示的名称                          |
   | `stroke`                    | 沙漏轮廓线颜色                           |
   | `w1` / `w2` / `w3`          | 水体渐变三段色（上 → 下）                    |
   | `pot1` / `pot2` / `pot3`    | 花盆底色与明暗面                          |
   | `soil1` / `soil2` / `soil3` | 土壤三片折面                            |
   | `price`                     | 解锁所需水滴数                           |
2. **（可选）在 `parts.config.js` 的 `skinOverrides` 加贴图**，键必须与上面的 `id` 完全一致：
   ```js
   skinOverrides: {
     'sakura': {
       frame: 'assets/parts/frame/sakura.png',
       icons: { shop: 'assets/parts/icons/shop-sakura.png' }
     }
   }
   ```
3. **强制刷新** `Ctrl+F5`，商店会出现「樱雪」，花 5 水滴解锁后即可切换。

### 优先级与注意事项

- 优先级：`skinOverrides[当前外观id]` > `parts.config.js` 顶层通用配置 > 内置矢量。某件没配就逐级回退。
- `id` 只能用英文小写字母和数字；加入 `SKINS` 后存档白名单会自动放行，不用改存档代码。
- 商店里的外观缩略图是用 `SKINS` 配色常量画的多边形，**不受贴图影响**；想让缩略图跟着变，改对应配色字段即可。
- 播放/暂停的状态图标（三角 / 双竖条）始终由代码绘制，贴图只换八边形底座，避免状态看不出来。
- 外观贴图只在页面加载和换肤时重绑；切换花朵不影响外观贴图。
- 图片缺失或格式错误会自动回退内置矢量，页面不会报错崩页。

## 降级规则

- 图片路径写错、文件缺失、格式不支持 → 自动回退到内置矢量（植物为通用嫩芽/花苞/花朵备选矢量），页面不会白屏。
- 只想给部分部件换图 → 其余留空 `''`，保持内置绘制。
- 改完配置需强制刷新（`Ctrl+F5`）以绕过浏览器缓存。
