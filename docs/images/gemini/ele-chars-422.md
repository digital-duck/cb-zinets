## Banana diagram
- https://gemini.google.com/app/ae0a6713e540e55e


## Category

- https://gemini.google.com/app/e68a08623f4ffed6

In paleography and traditional *Liushu* (六书) classification, **pictographs (象形)** depict concrete objects, organisms, or physical phenomena. Because your 422-element **元字** table mixes full characters with positional radical variants (allographs) and some indicative/compound forms, the clearest pictographs in your list—grouped by semantic domain—fall into the following sets:

### 1. Sky, Terrain, and Natural Forces

* **Celestial & atmospheric:** 日, 月, 雨, 云, 电
* **Landforms & water:** 山, 川, 水 (and variants 氺, 氵), 火 (and variant 灬), 石, 田, 井, 丘, 厂, 阜 (and variant 阝), 申

### 2. Humans and Anatomy

* **Figures & postures:** 人 (and 亻), 女, 子, 大, 儿, 卩 / 㔾, 尸
* **Head & face:** 自 (originally nose/snout), 目, 口, 耳, 鼻, 齿, 舌, 首, 面, 页
* **Internal & limbs:** 心 (and 忄), 手 (and 扌, 爫, 又), 足 (and 疋), 骨, 血, 肉, 毛, 皮

### 3. Animals, Birds, and Insects

* **Mammals & reptiles:** 牛 (and 牜), 犬 (and 犭), 马, 羊 (and ⺶), 豕, 豸, 鹿, 龟, 黾, 龙
* **Birds & flight:** 鸟, 隹, 羽, 飞
* **Insects & aquatic life:** 虫, 鱼
* **Animal parts:** 角, 爪

### 4. Plants, Crops, and Vessels

* **Flora & crops:** 木 (and 朩), 禾, 米, 瓜, 艹, 竹 (and 𥫗), 麦, 麻, 黍, 韭, 豆, 谷, 甘
* **Containers & substances:** 皿, 缶, 酉, 瓦, 玉 / 王 / 𤣩, 贝, 金 (and 钅), 束 / 柬

### 5. Artifacts, Structures, and Vehicles

* **Weapons & tools:** 刀 (and 刂), 戈, 矛, 矢, 弓, 斤, 斗, 网 (and 罒)
* **Architecture & instruments:** 宀, 广, 门, 户, 高, 鼓
* **Transport & textiles:** 车, 舟, 衣 (and 衤), 巾, 糸 (and 纟), 革

### Borderline / Non-Strict Cases in Your List

A few entries are often loosely treated as pictographic in learners' charts, though philologists usually classify them elsewhere:

* **Indicatives / abstract marks (指事):** 一, 二, 三, 上, 下, 中, 刃, 本, 末, 旦
* **Compounds / later derivatives (会意 / 形声):** 麻 (hemp plant with fiber/shelter framing), 鼓 (drum with striking/ornament elements), 音, 香, 齐

If you want to tighten the **元字** schema for `zitex` / **ZiNets**, it helps to keep a separate `canonical_of` pointer for allographs (e.g., `氵 -> 水`, `钅 -> 金`, `衤 -> 衣`) so pictograph counts aren't double-counted across forms.