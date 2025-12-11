// ======================================================
// 1. 口味資料庫 (用於動態顯示彈窗內容)
// ======================================================
const FLAVOR_DATA = {
    'durian-musang': {
        title: '馬來西亞貓山王榴槤',
        subtitle: 'Musang King Durian Gelato',
        image: String( image= "images/30.jpg"),
        description: '被譽為榴槤界的愛馬仕，我們嚴選頂級馬來西亞**貓山王榴槤**，將飽滿香濃的果肉製成冰淇淋。其口感綿密細緻，帶有奶油般的滑順感與複雜的甜香層次，是榴槤愛好者不可錯過的極致風味。',
        craft: '遵循義式冰淇淋低脂、低糖的原則，完整保留貓山王榴槤的天然香氣與豐富營養，每一口都是對食材本味的忠實呈現。',
        feature1: '頂級貓山王榴槤果肉',
        price: 'NT$ 150 / 單球 (特選)',
        priceNote: '本口味為特選食材，價格略高於一般口味。'
    },
    'durian-golden': {
        title: '泰國金枕頭榴槤',
        subtitle: 'Golden Pillow Durian Gelato',
        image: String( image= "images/31.png"),
        description: '選用泰國著名的**金枕頭榴槤**製作，香氣濃郁卻不過分刺激，口感甜美且果肉厚實。相較於貓山王，金枕頭的風味更加柔和親民，適合初次嘗試榴槤冰淇淋的顧客。',
        craft: '使用新鮮金枕頭果肉與純淨鮮乳慢製，確保冰淇淋擁有絕佳的平衡感，清甜不膩。',
        feature1: '新鮮泰國金枕頭',
        price: 'NT$ 110 / 單球'
    },
    'pistachio': {
        title: '西西里開心果DOP',
        subtitle: 'Pistacchio di Sicilia DOP',
        image: String( image= "images/32.jpg"),
        description: '義式冰淇淋的經典代表，使用義大利**西西里島DOP產區認證的頂級開心果**。我們從生果開始自行烘烤、研磨成醬，過程繁複，只為呈現最純正、濃郁且帶有堅果奶油香的極品風味。',
        craft: '全程低溫慢烘、石磨研磨，確保開心果油份完整釋放，創造出細緻而濃烈的風味層次。',
        feature1: '西西里DOP認證開心果',
        price: 'NT$ 150 / 單球'
    },
    'brown-sugar': {
        title: '冠軍 — 黑糖鹽之花',
        subtitle: 'Brown Sugar & Fleur de Sel Champion',
        image: String( image= "images/33.png"),
        description: '榮獲上海國際手工冰淇淋大師賽分區**冠軍**的招牌口味！結合台灣傳統**柴燒黑糖**的溫潤甜香，以及法國頂級**鹽之花**的細膩鹹味，創造出鹹甜交織、層次豐富的驚艷口感。',
        craft: '獨家比例配方，將黑糖熬煮的焦香與鹽之花的礦物感完美融合於冰淇淋基底。',
        feature1: '台灣柴燒黑糖、法國鹽之花',
        price: 'NT$ 110 / 單球'
    },
    // 其他口味可以依照此格式自行補齊
    'mango': {
        title: '愛文芒果',
        subtitle: 'Irwin Mango Sorbetto',
        image: String( image= "images/34.jpg"),
        description: '選用台南當季最新鮮的**愛文芒果**，以無乳製品的**雪酪**形式製作，完整保留了芒果最原始的濃郁香甜滋味與纖維感，口感清爽，是夏日消暑首選。',
        craft: '高比例新鮮果肉，不添加一滴牛奶或鮮奶油，讓芒果的風味純粹而爆發。',
        feature1: '台南當季愛文芒果',
        price: 'NT$ 100 / 單球'
    },
    'milk': {
        title: '小農生乳',
        subtitle: 'Local Farm Fresh Milk',
        image: String( image= "images/35.png"),
        description: '最能考驗義式冰淇淋基底的經典原味。使用彰化**福興牧場**每日產地直送的頂級**小農生乳**，奶香濃醇十足，口感滑順，展現義式冰淇淋的細膩本質。',
        craft: '以生乳為基底，經過十數小時的低速攪拌與熟成，風味更加厚實。',
        feature1: '彰化福興牧場生乳',
        price: 'NT$ 100 / 單球'
    },
    // 補足其餘 12 個口味的價格/描述
    'purple-rice': {
        title: '濁水溪紫米',
        subtitle: 'Zhuoshuixi Purple Rice',
        image: String( image= "images/36.png"),
        description: '選用台灣優質的**濁水溪紫米**，將紫米熬煮至香Q綿密，並融入冰淇淋中，帶有天然的穀物香氣與扎實的顆粒感，是充滿在地風味的養生甜點。',
        craft: '紫米需經過長時間浸泡與蒸煮，確保口感軟糯，再與冰淇淋完美結合。',
        feature1: '濁水溪優質紫米',
        price: 'NT$ 100 / 單球'
    },
    'lychee': {
        title: '玉荷包',
        subtitle: 'Yuhebao Lychee Sorbetto',
        image: String( image= "images/37.jpg"),
        description: '採用高雄大樹產區的**玉荷包荔枝**，果肉飽滿多汁，香氣清新高雅。以雪酪方式呈現，完美捕捉荔枝在口中爆發的甜蜜與清爽。',
        craft: '手工去殼去核，確保每一口都是純粹的荔枝果肉風味。',
        feature1: '高雄大樹玉荷包荔枝',
        price: 'NT$ 100 / 單球'
    },
    'chocolate': {
        title: '莊園巧克力',
        subtitle: 'Single Origin Dark Chocolate',
        image: String( image= "images/38.png"),
        description: '使用 100% **單一莊園頂級巧克力**，不添加其他可可粉，口感滑順濃郁，帶有複雜的可可酸度和果香，風味層次豐富，是獻給巧克力控的精品。',
        craft: '低溫慢速融合，保留巧克力脂質的細膩感與深層的可可風味。',
        feature1: '100% 頂級莊園可可',
        price: 'NT$ 100 / 單球'
    },
    'vanilla': {
        title: '馬達加斯加香草',
        subtitle: 'Madagascar Vanilla Bean',
        image: String( image= "images/39.jpg"),
        description: '採用頂級**馬達加斯加波旁香草莢**，冰淇淋中能清晰看見香草籽。純淨而溫和的甜香，將牛奶的醇厚度完美襯托出來。',
        craft: '香草莢經長時間浸泡釋放天然香精，風味自然濃郁。',
        feature1: '頂級波旁香草莢',
        price: 'NT$ 100 / 單球'
    },
    'oreo': {
        title: 'ＯＲＥＯ',
        subtitle: 'OREO Cookies & Cream',
        image: String( image= "images/40.jpg"),
        description: '經典 **OREO** 餅乾塊與香濃的義式冰淇淋完美結合，帶來豐富的餅乾碎粒口感和牛奶甜香，是大人小孩都愛的風味。',
        craft: '在冰淇淋接近凝固時加入手掰的 OREO 餅乾，確保餅乾塊的完整和脆度。',
        feature1: '經典 OREO 餅乾',
        price: 'NT$ 100 / 單球'
    },
    'yakult': {
        title: '多多',
        subtitle: 'Yakult Probiotic Drink',
        image: String( image= "images/41.png"),
        description: '將清爽的**養樂多**風味融入雪酪，酸甜適中，喚起童年記憶。口感極度清爽，非常開胃解膩。',
        craft: '高比例的養樂多原汁，以雪酪工藝製作，保留清爽的乳酸菌風味。',
        feature1: '經典養樂多飲品',
        price: 'NT$ 100 / 單球'
    },
    'guava': {
        title: '洛神芭樂',
        subtitle: 'Roselle Guava Sorbetto',
        image: String( image= "images/42.png"),
        description: '充滿台灣在地特色的創意口味。選用社頭**芭樂**的清新，搭配**洛神花**的天然酸甜滋味，口感清新爽口，尾韻帶有花果香。',
        craft: '芭樂去籽打泥，洛神花煮汁，兩者完美結合，層次分明。',
        feature1: '社頭芭樂、洛神花',
        price: 'NT$ 100 / 單球'
    },
    'peanut': {
        title: '海鹽花生',
        subtitle: 'Sea Salt Peanut',
        image: String( image= "images/43.png"),
        description: '嚴選優質**台灣花生**研磨成醬，搭配法國**海鹽**提味。濃郁的花生香與海鹽的鹹味完美平衡，帶來鹹香甜美的豐富滋味層次。',
        craft: '花生經烘烤後手工研磨成濃醬，保留部分花生碎粒增加口感。',
        feature1: '台灣花生、法國海鹽',
        price: 'NT$ 100 / 單球'
    },
    'oolong': {
        title: '高山烏龍',
        subtitle: 'High Mountain Oolong Tea',
        image: String( image= "images/47.jpg"),
        description: '使用台灣頂級**高山烏龍茶葉**，經過長時間浸泡與萃取，茶香清雅、回甘不苦澀，完美展現東方茶韻的細緻與芬芳。',
        craft: '茶葉經熱泡與冷泡雙重萃取，將茶多酚與清香完整融入鮮乳基底。',
        feature1: '台灣頂級高山烏龍',
        price: 'NT$ 100 / 單球'
    },
    'passion-fruit': {
        title: '埔里百香果',
        subtitle: 'Puli Passion Fruit Sorbetto',
        image: String( image= "images/46.png"),
        description: '新鮮**埔里百香果**費工手工去籽製作成雪酪，保留了百香果籽的清脆口感。極致的酸甜滋味及果香紮實綿滑，讓人精神一振。',
        craft: '新鮮百香果原汁製作，口感介於冰淇淋與傳統雪酪之間，綿密且紮實。',
        feature1: '新鮮埔里百香果',
        price: 'NT$ 100 / 單球'
    },
    'matcha': {
        title: '小山園抹茶',
        subtitle: 'Koyama-en Matcha',
        image: String( image= "images/45.png"),
        description: '採用日本京都**小山園頂級抹茶粉**，茶香濃郁、苦甜適中且帶有回甘。這是抹茶愛好者追求的極致日式美味。',
        craft: '使用高溫刷茶方式，確保抹茶粉完全溶解並釋放香氣，再與基底融合。',
        feature1: '京都小山園頂級抹茶',
        price: 'NT$ 100 / 單球'
    },
    'tiramisu': {
        title: '提拉米蘇',
        subtitle: 'Tiramisu Gelato',
        image: String( image= "images/44.png"),
        description: '將經典義式甜點化身為冰淇淋。以**馬斯卡彭起司**為基底，搭配濃郁的咖啡液和微苦的可可粉，口感豐富且充滿大人風味。',
        craft: '冰淇淋中混入義式濃縮咖啡浸泡的手指餅乾，重現經典提拉米蘇的口感。',
        feature1: '馬斯卡彭起司、濃縮咖啡',
        price: 'NT$ 100 / 單球'
    }
};

// ======================================================
// 2. DOM 操作函式
// ======================================================

/**
 * 漢堡選單開關
 */
function toggleMenu() {
    const nav = document.getElementById('mainNav');
    nav.classList.toggle('active');
}

/**
 * 顯示口味詳細資訊彈窗
 * @param {string} flavorKey - 口味資料庫中的鍵值 (例如: 'durian-musang')
 */
function showFlavor(flavorKey) {
    const detailElement = document.getElementById('flavorDetail');
    const data = FLAVOR_DATA[flavorKey];

    if (!data) {
        console.error('找不到對應的口味資料:', flavorKey);
        return;
    }

    // 填充彈窗內容
    document.getElementById('detailImage').src = data.image;
    document.getElementById('detailImage').alt = data.title;
    document.getElementById('detailTitle').textContent = data.title;
    document.getElementById('detailSubtitle').textContent = data.subtitle;
    document.getElementById('detailDescription').innerHTML = data.description;
    document.getElementById('detailCraft').textContent = data.craft;
    document.getElementById('feature1').textContent = data.feature1;

    // 填充價格資訊
    const priceInfoElement = document.getElementById('detailPrice');
    priceInfoElement.querySelector('.price-value').textContent = data.price;
    
    // 檢查是否有特別的價格註記
    const priceNoteElement = priceInfoElement.querySelector('.price-note');
    if (data.priceNote) {
        priceNoteElement.textContent = data.priceNote;
    } else {
        // 使用預設註記
        priceNoteElement.textContent = '依每日庫存調整,請以現場價格為主';
    }

    // 顯示彈窗並禁止背景滾動
    detailElement.classList.add('active');
    document.body.style.overflow = 'hidden'; 
}

/**
 * 關閉口味詳細資訊彈窗
 */
function closeFlavor() {
    const detailElement = document.getElementById('flavorDetail');
    detailElement.classList.remove('active');
    document.body.style.overflow = ''; // 恢復背景滾動
}

// 確保點擊彈窗外部區域也能關閉
document.getElementById('flavorDetail').addEventListener('click', function(event) {
    if (event.target === this) {
        closeFlavor();
    }
});