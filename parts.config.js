/* ============================================================================
   Plantime 部件贴图配置 —— 换贴图只需要改本文件 + 往 assets/parts/ 放图片
   ----------------------------------------------------------------------------
   【怎么用】
   1. 把 PNG（推荐透明底）放到 assets/parts/ 对应子目录。
   2. 在下面对应的引号里填相对路径，例如：
        frame: 'assets/parts/frame/sunset.png',
   3. 留空 '' = 使用内置矢量绘制（植物为通用嫩芽/花苞/花朵备选矢量）。
   4. 图片缺失、加载失败或格式错误会自动回退到内置矢量，游戏不会白屏。
   5. 浏览器会缓存本文件，改完按 Ctrl+F5 强制刷新。

   【贴图尺寸规格】（像素，透明背景 PNG 优先；引擎按 contain 缩放）
   ┌──────────┬──────────────┬──────────────────────────────────────────────┐
   │ 部件      │ 推荐图片尺寸  │ 绘制说明                                     │
   ├──────────┼──────────────┼──────────────────────────────────────────────┤
   │ frame    │ 300 × 470    │ 整个沙漏画布，透明底，只画外轮廓（颈部要断口） │
   │ water    │ 248 × 218    │ 上杯内壁水体区（对应 viewBox x26 y26 起）     │
   │ pot      │ 248 × 218    │ 下盆壁块面（对应 viewBox x26 y244 起）         │
   │ soil     │ 244 × 64     │ 土壤带（对应 viewBox x28 y398 起）             │
   │ plant    │ 84 × 108     │ 以底部中央为锚点向上生长；键名 = 花朵id_阶段    │
   │ drop     │ 40 × 52      │ 下落水滴，2× 高清；显示时被缩到 10 × 13        │
   │ icons    │ 128 × 128    │ 方形透明 PNG，自动 contain 到各按钮             │
   └──────────┴──────────────┴──────────────────────────────────────────────┘

   【植物键名】阶段 0=嫩芽 1=花苞 2=花朵 3=繁花
   只需提供 0/1/2 三张贴图；繁花 3 无需单独制作，引擎自动复用该花的 2（花朵）
   贴图按 BLOOM_LAYOUT 的 9 组 [x, y, 缩放, 镜像] 缩放镜像生成九株，并加白色描边。
   可用花朵 id：oxalis / sunflower / tulipa / yellowpeach / blackcat
   贴图路径留空、文件缺失或格式错误时，自动换回通用备选矢量（嫩芽/花苞/花朵）。

   【换肤覆盖】skinOverrides 可让某款外观使用专属贴图，优先级高于上面的通用项。
   ========================================================================== */
window.PLANTIME_PARTS = {

  /* ---- 沙漏内部件（透明底 PNG，按上表尺寸）---- */
  frame: '',
  water: '',
  pot:   '',
  soil:  '',

  /* ---- 植物：键名 = 花朵id_阶段（0 嫩芽 / 1 花苞 / 2 花朵），未填写的用通用备选矢量 ----
     繁花 3 不用配置：有 2 贴图时自动复用生成九株，无 2 贴图时用通用备选矢量繁花。 */
  plant: {
    /* 已放入 168×216（84×108 的 2× 高清）透明 PNG，引擎按 contain 缩放 */
    'oxalis_0':     'assets/parts/plant/oxalis_0.png',
    'oxalis_1':     'assets/parts/plant/oxalis_1.png',
    'oxalis_2':     'assets/parts/plant/oxalis_2.png',
    'sunflower_0':  'assets/parts/plant/sunflower_0.png',
    'sunflower_1':  'assets/parts/plant/sunflower_1.png',
    'sunflower_2':  'assets/parts/plant/sunflower_2.png',
    'tulipa_0':     'assets/parts/plant/tulipa_0.png',
    'tulipa_1':     'assets/parts/plant/tulipa_1.png',
    'tulipa_2':     'assets/parts/plant/tulipa_2.png',
    'yellowpeach_0': 'assets/parts/plant/yellowpeach_0.png',
    'yellowpeach_1': 'assets/parts/plant/yellowpeach_1.png',
    'yellowpeach_2': 'assets/parts/plant/yellowpeach_2.png',
    'blackcat_0':   'assets/parts/plant/blackcat_0.png',
    'blackcat_1':   'assets/parts/plant/blackcat_1.png',
    'blackcat_2':   'assets/parts/plant/blackcat_2.png'
  },

  /* ---- 下落水滴 ---- */
  drop: '',

  /* ---- 图标（统一 128×128 方形透明 PNG，自动缩放）----
     gear=标题左侧齿轮  brand=水滴螺旋设置  wallet=钱包底图（数字仍由代码绘制）
     shop=商店  dex=图鉴  durUp/durDown=时长上下三角  play=播放键八边形底座
     注意：播放/暂停的三角与双竖条状态图标仍由代码绘制，保证状态可辨。 */
  icons: {
    gear:    'assets/parts/icons/gear.png',
    brand:   'assets/parts/icons/brand.png',
    wallet:  '',
    shop:    '',
    dex:     '',
    durUp:   '',
    durDown: '',
    play:    ''
  },

  /* ---- 按外观皮肤覆盖（可选）----
     外观 id：celadon / sunset / midnight / mint
     写法与上面相同，命中后优先使用这里的值。 */
  skinOverrides: {
    // 'sunset': {
    //   frame: 'assets/parts/frame/sunset.png',
    //   water: 'assets/parts/water/sunset.png'
    // },
    // 'midnight': {
    //   icons: { shop: 'assets/parts/icons/shop-midnight.png' }
    // }
  }
};
