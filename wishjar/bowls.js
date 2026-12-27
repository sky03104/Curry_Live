/* 許願碗清單：設定頁（setup.html）和許願碗畫面（index.html）都讀這一份。
   新增一個碗：把兩層圖放進 wishjar/（或資料夾），在下面加一筆。
   欄位：id 網址用的代號（&bowl=代號）、name 顯示名稱、back 禮物後面那層、front 禮物前面那層（半透明蓋上去）、
   U/cx/cy/openW 是「碗口中心與寬度」的位置（用同一把尺：U 是整張圖在這把尺上的邊長，cx、cy 是碗口中心，openW 是碗口寬）、depth/foot 是碗深、圈足高度佔碗口寬度的比例。 */
window.WJ_BOWLS = [
  { id: 'blue', name: '乞丐碗', back: 'bowl_back.png', front: 'bowl_front.png', U: 260, cx: 127, cy: 88, openW: 222, depth: 0.428, foot: 0.0405, widthFrac: 0.58, noseY: 8 },
  // 鬥牛犬藍碗：整張圖（狗＋碗）縮進畫面，碗在圖的左下；U／Uh 是圖寬高，cx／cy 碗口橢圓中心，openW 碗口內寬；front 不透明（碗壁把掉進碗裡的禮物下半截遮住）
  { id: 'dog', name: '米其林碗', back: 'bowl2_back.png', front: 'bowl2_front.png', fit: true, giftScale: 1.8, padLeft: 330, U: 1208, Uh: 922, cx: 318, cy: 634, openW: 500, depth: 0.15, foot: 0.408, floorGap: 9, noseY: 250 },
  // 大寶狗碗：同一個碗，旁邊趴的是柴犬（狗在右邊；地板取在碗底與狗掌之間）
  { id: 'shiba', name: '大寶狗碗', back: 'bowl3_back.png', front: 'bowl3_front.png', fit: true, giftScale: 1.8, padLeft: 330, U: 1206, Uh: 928, cx: 334, cy: 611, openW: 500, depth: 0.14, foot: 0.462, floorGap: 16, noseY: 337 },
  // 米其林狗碗二代：狗坐著抬頭、前面一個藍色玻璃罐（禮物掉進罐子，滿了往上疊，再滑到旁邊的地上與左邊的布球上）。
  // can：罐子裡面的範圍（圖上的格）x1／x2 左右牆、top 罐口、floor 罐底；balls：布球（圓心 cx／cy、半徑 r，xmax＝只取這條線左邊那一塊，免得擠進罐子裡）；frontAlpha：罐身前面那層的透明度（半透明＝像隔著玻璃看到禮物）
  { id: 'dog2', name: '米其林狗碗二代', back: 'bowl4_back.png', front: 'bowl4_front.png', fit: true, giftScale: 3.5, U: 1091, Uh: 1442, cx: 580, cy: 768, openW: 392, depth: 0.15, foot: 1.4878, floorGap: 32, noseY: 560, frontAlpha: 0.5,
    can: { x1: 385, x2: 777, top: 768, floor: 1322 }, balls: [{ cx: 262, cy: 1232, r: 172, xmax: 366 }] },
  // 米其林狗碗二代（動畫版）：狗改成逐格動畫（dogstrip_bowl4.png，坐姿不動、只有頭動：抬頭張嘴→低頭→吐舌捲禮物→咬→抬回去），罐子與布球另外一張（make_bowl4_only.py）；禮物停下來 3 秒後會被狗一個個吃掉
  { id: 'dog2_anim', name: '米其林狗碗二代(動畫版)', back: 'bowl4_bowl.png', front: 'bowl4_front.png', fit: true, giftScale: 3.5, U: 1091, Uh: 1442, cx: 580, cy: 768, openW: 392, depth: 0.15, foot: 1.4878, floorGap: 32, noseY: 560, frontAlpha: 0.5,
    can: { x1: 385, x2: 777, top: 768, floor: 1322 }, balls: [{ cx: 262, cy: 1232, r: 172, xmax: 366 }],
    anim: { sheet: 'dogstrip_bowl4.png', n: 8, fw: 289, fh: 423, k: 3.3, ax: 1085, ay: 1425, fps: 8, loopFps: 5, states: { rest: 7, up: [7, 1, 2], loop: [2, 3, 4, 5], down: [6, 7] },
      mouth: [[133, 99], [143, 130], [147, 197], [150, 225], [173, 122], [162, 110], [164, 104], [130, 110]] } },
  // 逐格動畫版：整隻狗是一排連續圖（make_dog_strip.py 做的），碗另外一張只有碗（make_bowl_only.py）；pad＝圖上方多留的空間（狗站起來比較高）。
  // anim：sheet 動畫條、n 格數、fw／fh 每格大小、k 縮放、ax／ay 每格右下角（屁股＋腳底）貼在圖上的位置、states 各階段用哪幾格（從 0 算）、mouth 每格嘴巴位置
  { id: 'dog_anim', name: '米其林碗(動畫版)', back: 'bowl2_bowl.png', front: 'bowl2_front.png', fit: true, giftScale: 1.8, padLeft: 330, U: 1208, Uh: 1002, pad: 80, cx: 318, cy: 714, openW: 500, depth: 0.15, foot: 0.408, floorGap: 9, noseY: 330,
    anim: { sheet: 'dogstrip_bowl2.png', n: 8, fw: 299, fh: 296, k: 3.2, ax: 1207, ay: 935, fps: 8, loopFps: 5, states: { rest: 7, up: [7, 1, 2], loop: [2, 3, 5, 6], down: [6, 1, 7] },
      mouth: [[106, 146], [95, 156], [106, 182], [99, 222], [98, 154], [97, 130], [84, 120], [89, 180]] } },
  { id: 'shiba_anim', name: '大寶狗碗(動畫版)', back: 'bowl3_bowl.png', front: 'bowl3_front.png', fit: true, giftScale: 1.8, padLeft: 330, U: 1206, Uh: 988, pad: 60, cx: 334, cy: 671, openW: 500, depth: 0.14, foot: 0.462, floorGap: 16, noseY: 397,
    anim: { sheet: 'dogstrip_bowl3.png', n: 8, fw: 288, fh: 390, k: 2.5, ax: 1205, ay: 965, fps: 8, loopFps: 5, states: { rest: 7, up: [7, 1, 2], loop: [2, 3, 5, 6], down: [6, 1, 7] },
      mouth: [[106, 184], [63, 170], [56, 218], [56, 288], [78, 161], [60, 121], [83, 104], [71, 172]] } },
  // 大寶宣傳版：平常循環播大寶宣傳影片（透明底、無聲，1080x1080 的畫面縮進視窗），狗碗固定在左下角；有人送禮物時影片隱藏、大寶（用遊戲裡的走路／啃骨頭／吃雞腿逐格圖）走過去把禮物一個個吃掉，吃完走回原位再繼續播影片。
  // promo：video 影片檔、vs 影片畫面縮小成視窗的幾倍（靠右下角，讓網址條不被碗擋住）、bowlW 碗口寬（影片畫面 1080 的幾格）、x0／foot 影片裡大寶的水平中心與腳底位置（切換時對準，不會跳）、k 走路圖縮放（吃的圖各自有 k，因為原圖裡的狗大小不同，要縮放到跟影片裡的大寶一樣大）、bowlShift 碗往右挪多少（視窗短邊的幾倍）、吃禮物時大寶站的位置由程式依碗的位置自動算、speed 走路速度（每秒幾格）、walk／eats 各動畫圖
  { id: 'dabao_promo', name: '大寶宣傳版', back: 'bowl3_bowl.png', front: 'bowl3_front.png', fit: true, giftScale: 1.8, U: 1206, Uh: 928, cx: 334, cy: 611, openW: 500, depth: 0.14, foot: 0.462, floorGap: 16, noseY: 208,
    promo: { video: 'dabao_promo.webm', bowlW: 310, bowlShift: 0.05, vs: 0.9, x0: 600, foot: 935, k: 450 / 441, speed: 260,
      walk: { src: '../assets/heroes/dabao_walk.png', n: 8, fw: 522, fh: 444, foot: 441, fps: 10, stand: 4, mouth: [0.04, 0.35] },
      eats: [
        { src: '../assets/heroes/dabao_eat.png', n: 8, fw: 384, fh: 387, foot: 383, k: 1.33, loop: [3, 4, 5, 6, 5, 4], fps: 6, mouth: [0.10, 0.45] },
        { src: '../assets/heroes/dabao_drumstick.png', n: 8, fw: 379, fh: 360, foot: 350, k: 1.31, loop: [3, 4, 5, 6, 5, 4], fps: 6, mouth: [0.12, 0.45] }
      ] } }
];
