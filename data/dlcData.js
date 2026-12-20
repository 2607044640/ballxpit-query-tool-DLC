/**
 * BALL x PIT: Risen Ballbylon DLC & Community Mod Extensions
 * Local offline extension loaded right after data/effectProperties.js.
 *
 * ALL icons are real PNG game assets copied locally into:
 *   img/dlc/balls/<slug>.png     (24/24 Risen Ballbylon DLC balls)
 *   img/dlc/passives/<slug>.png  (23/23 DLC base passives + 22/22 DLC evolved passives)
 *
 * Passive recipes & effects sourced from v1.308 datamine (tomaskir/ball-x-pit-companion).
 */

(function () {
  // ==================== DLC 伤害类型 / 状态效果 ====================
  if (typeof DAMAGE_TYPE !== "undefined") {
    DAMAGE_TYPE.BEAST = { id: "kBeast", name: "Beast", nameCn: "野兽", released: true, icon: "🐾" };
    DAMAGE_TYPE.FORCE = { id: "kForce", name: "Force", nameCn: "原力", released: true, icon: "💨" };
    DAMAGE_TYPE.WATER = { id: "kWater", name: "Water", nameCn: "水流", released: true, icon: "💧" };
    DAMAGE_TYPE.WOOD = { id: "kWood", name: "Wood", nameCn: "木灵", released: true, icon: "🪵" };
  }

  if (typeof STATUS_EFFECT !== "undefined") {
    STATUS_EFFECT.IVY = { id: "kIvy", name: "Ivy", nameCn: "藤蔓", released: true, icon: "🌿", desc: "Stacks damage over time and bursts at 5 stacks", descCn: "持续造成伤害，叠满5层时引爆造成范围伤害" };
    STATUS_EFFECT.KNOCKUP = { id: "kKnockup", name: "Knockup", nameCn: "击飞", released: true, icon: "⬆️", desc: "Launches enemies briefly so balls pass underneath", descCn: "短暂击飞敌人，让弹珠从下方穿过并在落地时造成伤害" };
  }

  const DLC_META = {
    dlc: "risen_ballbylon",
    sourceLabel: "Risen Ballbylon DLC",
    sourceLabelCn: "升天球比伦 DLC",
    released: true
  };

  // ==================== 4 个 DLC 新增基础球 (真实 PNG 图标) ====================
  const dlcBaseBalls = [
    {
      ...DLC_META,
      id: "BEAST", name: "Beast", nameCn: "野兽", img: "dlc/balls/beast.png",
      effect: "Attaches to enemies, dealing 50-100 damage per second until it is destroyed/dies.",
      effectCn: "咬住并附着在敌人身上，每秒造成 50-100 点伤害，直至目标死亡。",
      damageType: DAMAGE_TYPE.BEAST, tags: [TAGS.DOT, TAGS.SUMMON]
    },
    {
      ...DLC_META,
      id: "FORCE", name: "Force", nameCn: "原力", img: "dlc/balls/force.png",
      effect: "Pierces through enemies, with its damage increasing by 10% each time it hits an enemy (max 200%).",
      effectCn: "穿透敌人，每次命中敌人时伤害提升 10%（最高 200%）。",
      damageType: DAMAGE_TYPE.FORCE, tags: [TAGS.PENETRATE]
    },
    {
      ...DLC_META,
      id: "WATER", name: "Water", nameCn: "水", img: "dlc/balls/water.png",
      effect: "Explodes into 3-5 baby water balls on hit and deals 30-80 damage to nearby enemies. Has a 3s cooldown.",
      effectCn: "命中敌人时爆裂出 3-5 颗水珠小球，并对附近敌人造成 30-80 点伤害（冷却 3 秒）。",
      damageType: DAMAGE_TYPE.WATER, aoeType: AOE_TYPE.BOMB, tags: [TAGS.AOE, TAGS.SUMMON]
    },
    {
      ...DLC_META,
      id: "WOOD", name: "Wood", nameCn: "木", img: "dlc/balls/wood.png",
      effect: "Deals 3-8 damage to nearby enemies. Area-of-effect damage increases by 10% with each hit (max 200%).",
      effectCn: "对附近敌人造成 3-8 点伤害，每次命中使范围伤害提升 10%（最高 200%）。",
      damageType: DAMAGE_TYPE.WOOD, aoeType: AOE_TYPE.AURA, tags: [TAGS.AOE]
    }
  ];

  // ==================== 19 个 DLC 矩阵进化球 (真实 PNG 图标) ====================
  const dlcEvolutions = [
    // --- Beast 野兽分支 (5) ---
    {
      ...DLC_META,
      name: "Hedgehog", nameCn: "刺猬", row: "BEAST", col: "BLEED", img: "dlc/balls/hedgehog.png",
      effect: "Inflicts 3 stacks of bleed (max 10) and shoots 1-3 spiky baby balls when hitting an enemy.",
      effectCn: "命中时施加 3 层流血（最高 10 层），并射出 1-3 颗带刺迷你弹珠。",
      damageTypes: [DAMAGE_TYPE.BEAST, DAMAGE_TYPE.BLEED], statusEffects: [STATUS_EFFECT.BLEED], tags: [TAGS.DOT, TAGS.SUMMON, TAGS.MULTI_HIT]
    },
    {
      ...DLC_META,
      name: "Kaiju", nameCn: "球斯拉", row: "BEAST", col: "EARTHQUAKE", img: "dlc/balls/kaiju.png",
      effect: "Moves slowly and deals triple damage. Deals 50-130 damage to nearby units every second.",
      effectCn: "移动缓慢但造成 3 倍伤害，并每秒对附近单位造成 50-130 点地震伤害。",
      damageTypes: [DAMAGE_TYPE.BEAST, DAMAGE_TYPE.EARTHQUAKE], aoeType: AOE_TYPE.EARTHQUAKE, tags: [TAGS.AOE]
    },
    {
      ...DLC_META,
      name: "Thunderbird", nameCn: "雷鸟", row: "BEAST", col: "LIGHTNING", img: "dlc/balls/thunderbird.png",
      effect: "Attaches to enemies, dealing 80-120 damage per second while emitting lightning that deals 1-40 damage to nearby enemies.",
      effectCn: "附着在敌人身上每秒造成 80-120 点伤害，并持续释放闪电对附近敌人造成 1-40 点伤害。",
      damageTypes: [DAMAGE_TYPE.BEAST, DAMAGE_TYPE.LIGHTNING], aoeType: AOE_TYPE.LIGHTNING, tags: [TAGS.DOT, TAGS.AOE, TAGS.MULTI_HIT]
    },
    {
      ...DLC_META,
      name: "Werewolf", nameCn: "狼人", row: "BEAST", col: "VAMPIRE", img: "dlc/balls/werewolf.png",
      effect: "Attaches to enemies, dealing 100-150 damage per second until the target dies. Has a 30% chance to recover 3 HP on kill.",
      effectCn: "附着在敌人身上每秒造成 100-150 点伤害直至其死亡，击杀时有 30% 几率恢复 3 点生命值。",
      damageTypes: [DAMAGE_TYPE.BEAST, DAMAGE_TYPE.VAMPIRE], tags: [TAGS.DOT, TAGS.LIFESTEAL]
    },
    {
      ...DLC_META,
      name: "Wolfpack", nameCn: "狼群", row: "BEAST", col: "BROOD_MOTHER", img: "dlc/balls/wolfpack.png",
      effect: "Spawns with extra copies of itself. Each copy attaches to an enemy and damages it every second until death.",
      effectCn: "发射时会同时生成多颗分身，每颗都会附着到敌人身上并每秒持续造成伤害直至目标死亡。",
      damageTypes: [DAMAGE_TYPE.BEAST], tags: [TAGS.SUMMON, TAGS.DOT, TAGS.MULTI_HIT]
    },

    // --- Force 原力分支 (5) ---
    {
      ...DLC_META,
      name: "Bullet", nameCn: "子弹", row: "FORCE", col: "IRON", img: "dlc/balls/bullet.png",
      effect: "Pierces enemies, starting with heavy bonus damage that scales down with each enemy hit.",
      effectCn: "穿透敌人，初始拥有高额额外伤害，每穿透一名敌人后伤害略微衰减。",
      damageTypes: [DAMAGE_TYPE.FORCE, DAMAGE_TYPE.NORMAL], tags: [TAGS.PENETRATE]
    },
    {
      ...DLC_META,
      name: "Gale", nameCn: "狂风", row: "FORCE", col: "WIND", img: "dlc/balls/gale.png",
      effect: "Knocks enemies briefly into the air so balls can pass underneath, dealing fall damage when they land.",
      effectCn: "短暂击飞敌人使弹珠能从下方穿过，敌人落地时承受坠落伤害。",
      damageTypes: [DAMAGE_TYPE.FORCE, DAMAGE_TYPE.WIND], statusEffects: [STATUS_EFFECT.KNOCKUP], tags: [TAGS.CC, TAGS.PENETRATE]
    },
    {
      ...DLC_META,
      name: "Misfortune", nameCn: "不幸", row: "FORCE", col: "DARK", img: "dlc/balls/misfortune.png",
      effect: "Curses enemies on a high-damage initial hit that destroys the ball, causing cursed targets to take extra damage after subsequent hits.",
      effectCn: "高伤害命中敌人并施加诅咒后自毁，被诅咒的目标在后续受击时会承受额外爆发伤害。",
      damageTypes: [DAMAGE_TYPE.FORCE, DAMAGE_TYPE.DARK], statusEffects: [STATUS_EFFECT.CURSE], tags: [TAGS.DEBUFF]
    },
    {
      ...DLC_META,
      name: "Stalagmite", nameCn: "石笋", row: "FORCE", col: "EARTHQUAKE", img: "dlc/balls/stalagmite.png",
      effect: "Deals damage to enemies in a 3x3 tile radius and briefly knocks them into the air so other balls pass underneath.",
      effectCn: "对 3x3 格范围内的敌人造成伤害并短暂击飞，让其他弹珠可以从下方穿过。",
      damageTypes: [DAMAGE_TYPE.FORCE, DAMAGE_TYPE.EARTHQUAKE], statusEffects: [STATUS_EFFECT.KNOCKUP], aoeType: AOE_TYPE.EARTHQUAKE, tags: [TAGS.AOE, TAGS.CC]
    },
    {
      ...DLC_META,
      name: "Waterfall", nameCn: "瀑布", row: "FORCE", col: "WATER", img: "dlc/balls/waterfall.png",
      effect: "Creates a waterfall for 8s on hit and destroys itself, dealing 10-15 damage per second within a 2-tile radius.",
      effectCn: "命中后自毁并生成持续 8 秒的瀑布区域，每秒对 2 格半径内的敌人造成 10-15 点伤害。",
      damageTypes: [DAMAGE_TYPE.FORCE, DAMAGE_TYPE.WATER], aoeType: AOE_TYPE.AURA, tags: [TAGS.AOE, TAGS.DOT]
    },

    // --- Water 水流分支 (5 矩阵 + 1 高级 Mudslide) ---
    {
      ...DLC_META,
      name: "Rot", nameCn: "腐烂", row: "WATER", col: "WOOD", img: "dlc/balls/rot.png",
      effect: "Destroys itself on hit, dealing a large percentage of the enemy's current HP as bonus damage (short cooldown).",
      effectCn: "命中敌人后自毁，造成基于目标当前生命值百分比的高额额外伤害（短冷却）。",
      damageTypes: [DAMAGE_TYPE.WATER, DAMAGE_TYPE.WOOD], tags: [TAGS.EXECUTE, TAGS.DEBUFF]
    },
    {
      ...DLC_META,
      name: "Siren", nameCn: "海妖", row: "WATER", col: "CHARM", img: "dlc/balls/siren.png",
      effect: "Passes through enemies. Each hit has a chance (~6%) to charm an enemy for a duration.",
      effectCn: "穿透敌人，每次命中有一定几率（约 6%）魅惑敌人。",
      damageTypes: [DAMAGE_TYPE.WATER, DAMAGE_TYPE.CHARM], statusEffects: [STATUS_EFFECT.CHARM], tags: [TAGS.PENETRATE, TAGS.CC]
    },
    {
      ...DLC_META,
      name: "Steam", nameCn: "蒸汽", row: "WATER", col: "BURN", img: "dlc/balls/steam.png",
      effect: "Passes through enemies and leaves a trail of steam for several seconds after launch, dealing continuous damage per second.",
      effectCn: "穿透敌人并在发射后的数秒内留下蒸汽轨迹，对区域内敌人造成持续每秒伤害。",
      damageTypes: [DAMAGE_TYPE.WATER, DAMAGE_TYPE.FIRE], aoeType: AOE_TYPE.AURA, tags: [TAGS.PENETRATE, TAGS.DOT, TAGS.AOE]
    },
    {
      ...DLC_META,
      name: "Tsunami", nameCn: "海啸", row: "WATER", col: "EARTHQUAKE", img: "dlc/balls/tsunami.png",
      effect: "Passes through enemies dealing heavy damage across a large area, but is destroyed on hitting any outer edge.",
      effectCn: "穿透敌人并对大范围造成高额伤害，但在撞到场地边缘后会立即销毁。",
      damageTypes: [DAMAGE_TYPE.WATER, DAMAGE_TYPE.EARTHQUAKE], aoeType: AOE_TYPE.EARTHQUAKE, tags: [TAGS.AOE, TAGS.PENETRATE]
    },
    {
      ...DLC_META,
      name: "Water Bug", nameCn: "水虫", row: "WATER", col: "BROOD_MOTHER", img: "dlc/balls/water-bug.png",
      effect: "Births a baby ball every single time it hits an enemy.",
      effectCn: "每次命中敌人时都会稳定生成 1 颗迷你弹珠。",
      damageTypes: [DAMAGE_TYPE.WATER], tags: [TAGS.SUMMON, TAGS.MULTI_HIT]
    },

    // --- Wood 木灵分支 (4) ---
    {
      ...DLC_META,
      name: "Ash", nameCn: "灰烬", row: "WOOD", col: "BURN", img: "dlc/balls/ash.png",
      effect: "Passes through enemies and leaves behind a trail of ash that applies stacking burn to enemies inside.",
      effectCn: "穿透敌人并留下灰烬轨迹，对范围内的敌人持续叠加燃烧层数。",
      damageTypes: [DAMAGE_TYPE.WOOD, DAMAGE_TYPE.FIRE], statusEffects: [STATUS_EFFECT.BURN], tags: [TAGS.PENETRATE, TAGS.DOT, TAGS.AOE]
    },
    {
      ...DLC_META,
      name: "Fruit", nameCn: "果实", row: "WOOD", col: "CELL", img: "dlc/balls/fruit.png",
      effect: "Is destroyed after hitting 3 enemies, but recovers 5 HP if it successfully makes it back to you.",
      effectCn: "命中 3 名敌人后销毁，若成功返回接住则恢复 5 点生命值。",
      damageTypes: [DAMAGE_TYPE.WOOD], tags: [TAGS.LIFESTEAL]
    },
    {
      ...DLC_META,
      name: "Ironwood", nameCn: "铁木", row: "WOOD", col: "IRON", img: "dlc/balls/ironwood.png",
      effect: "Deals 10-15 damage to nearby enemies. AoE damage increases by 15% with each hit (max 300%).",
      effectCn: "对附近敌人造成 10-15 点伤害，每次命中使范围伤害提升 15%（最高 300%）。",
      damageTypes: [DAMAGE_TYPE.WOOD, DAMAGE_TYPE.NORMAL], aoeType: AOE_TYPE.AURA, tags: [TAGS.AOE]
    },
    {
      ...DLC_META,
      name: "Ivy", nameCn: "常春藤", row: "WOOD", col: "POISON", img: "dlc/balls/ivy.png",
      effect: "Applies 1 stack of ivy per hit (1-4 dmg/s). At 5 stacks, consumes all stacks to deal 100-150 AoE damage.",
      effectCn: "命中施加 1 层藤蔓（每秒 1-4 伤），叠满 5 层时引爆并对周围造成 100-150 点范围伤害。",
      damageTypes: [DAMAGE_TYPE.WOOD, DAMAGE_TYPE.POISON], statusEffects: [STATUS_EFFECT.IVY, STATUS_EFFECT.POISON], tags: [TAGS.DOT, TAGS.AOE]
    }
  ];

  // ==================== 1 个 DLC 高级进化球 (真实 PNG 图标) ====================
  const dlcAdvancedEvolutions = [
    {
      ...DLC_META,
      name: "Mudslide", nameCn: "泥石流",
      components: ["Landslide", "Water"],
      img: "dlc/balls/mudslide.png",
      effect: "Creates a mudslide area on hit and destroys itself, damaging and slowing enemies inside for several seconds. (Recipe: Landslide [Stone + Earthquake] + Water)",
      effectCn: "命中后自毁并制造泥石流区域，持续数秒对范围内敌人造成伤害并减速。（前置：滑坡 [岩石+地震] + 水）",
      damageTypes: [DAMAGE_TYPE.WATER, DAMAGE_TYPE.EARTHQUAKE], statusEffects: [STATUS_EFFECT.SLOW], aoeType: AOE_TYPE.EARTHQUAKE, tags: [TAGS.AOE, TAGS.CC]
    }
  ];

  // ==================== 23 个 DLC 基础被动 (真实 PNG 图标，简中官译校准) ====================
  const dlcBaseItems = [
    { ...DLC_META, name: "Ancient Ladle", nameCn: "古代汤勺", img: "dlc/passives/ancient-ladle.png",
      effect: "Your combined ball has a 6% chance of birthing a copy of one of its components with each bounce.",
      effectCn: "你的合成球每次反弹时有 6% 几率生出一颗其组成球体的副本。" },
    { ...DLC_META, name: "Bent Spyglass", nameCn: "弯折望远镜", img: "dlc/passives/bent-spyglass.png",
      effect: "Balls that are shot while aiming backwards deal 60% more damage.",
      effectCn: "向后瞄准发射的弹珠造成 60% 额外伤害。" },
    { ...DLC_META, name: "Charged Bracelet", nameCn: "高能手镯", img: "dlc/passives/charged-bracelet.png",
      effect: "Increase range of all ball area-of-effects by an extra 20%.",
      effectCn: "所有弹珠的范围效果半径额外提高 20%。" },
    { ...DLC_META, name: "Cracked Cinderblock", nameCn: "碎裂煤砖", img: "dlc/passives/cracked-cinderblock.png",
      effect: "After a special ball passes through a wall, spawn 1–3 baby balls where it emerges.",
      effectCn: "特殊弹珠穿过墙壁后，在飞出位置生成 1–3 颗迷你弹珠。" },
    { ...DLC_META, name: "Crystal Decanter", nameCn: "水晶醒酒瓶", img: "dlc/passives/crystal-decanter.png",
      effect: "Balls deal 20% more damage when in orbit.",
      effectCn: "处于环绕轨道中的弹珠额外造成 20% 伤害。" },
    { ...DLC_META, name: "Eldritch Gauntlet", nameCn: "怪力臂铠", img: "dlc/passives/eldritch-gauntlet.png",
      effect: "Increase bonus damage after hitting the right wall by 20%.",
      effectCn: "击中右侧墙壁后的额外伤害加成提高 20%。" },
    { ...DLC_META, name: "Fractured Boulder", nameCn: "开裂巨石", img: "dlc/passives/fractured-boulder.png",
      effect: "Increase area-of-effect damage and status effect damage by 10%.",
      effectCn: "范围伤害（地震、激光、闪电等）与状态效果伤害（燃烧、中毒等）提高 10%。" },
    { ...DLC_META, name: "Goniometer", nameCn: "角度仪", img: "dlc/passives/goniometer.png",
      effect: "Balls' first bounce deals more damage based on how close to a perfect diagonal it is (up to 100%).",
      effectCn: "弹珠首次反弹的角度越接近完美对角线，伤害越高（最高 100%）。" },
    { ...DLC_META, name: "Hand Drill", nameCn: "手摇钻", img: "dlc/passives/hand-drill.png",
      effect: "Each time a ball loops around, it deals 30% extra damage on the next hit.",
      effectCn: "弹珠每次绕行一周后，下一次命中额外造成 30% 伤害。" },
    { ...DLC_META, name: "Hand Me Downs", nameCn: "旧衣物", img: "dlc/passives/hand-me-downs.png",
      effect: "Launch 1–3 baby balls randomly with each shot.",
      effectCn: "每次发射弹珠时随机发射1-3颗迷你弹珠。" },
    { ...DLC_META, name: "Juggler's Club", nameCn: "杂耍棒", img: "dlc/passives/jugglers-club.png",
      effect: "Balls deal an extra 5–15 damage to nearby enemies upon first landing.",
      effectCn: "弹珠首次落地时对附近敌人造成 5–15 点额外伤害。" },
    { ...DLC_META, name: "Kris Knife", nameCn: "流纹匕首", img: "dlc/passives/kris-knife.png",
      effect: "Backstabs deal 10–15 bonus damage until they hit the back of the field.",
      effectCn: "背刺命中造成 10–15 点额外伤害，直到弹珠击中场地顶端。" },
    { ...DLC_META, name: "Kunai", nameCn: "苦无", img: "dlc/passives/kunai.png",
      effect: "Balls deal 10–15 bonus damage to bosses and minibosses.",
      effectCn: "弹珠对 Boss 和精英怪造成 10–15 点额外伤害。" },
    { ...DLC_META, name: "Lucky Coin", nameCn: "幸运硬币", img: "dlc/passives/lucky-coin.png",
      effect: "30% bonus gold dropped. Launch 1–2 baby balls when picking up gold or other resources.",
      effectCn: "金币掉落量增加 30%；拾取金币或其他资源时发射 1–2 颗迷你弹珠。" },
    { ...DLC_META, name: "Refracting Glass", nameCn: "折射镜", img: "dlc/passives/refracting-glass.png",
      effect: "After a special ball reaches its target position, spawn 1–2 baby balls from that position.",
      effectCn: "特殊弹珠到达目标位置后，在该位置生成 1–2 颗迷你弹珠。" },
    { ...DLC_META, name: "Rusted Blade", nameCn: "生锈之刃", img: "dlc/passives/rusted-blade.png",
      effect: "Whenever bleed is applied, add 2 extra stacks.",
      effectCn: "每次施加流血时，额外附加 2 层流血。" },
    { ...DLC_META, name: "Silver Revolver", nameCn: "白银左轮", img: "dlc/passives/silver-revolver.png",
      effect: "Balls pierce and deal 50% extra damage to the first enemy they hit.",
      effectCn: "弹珠穿透并对命中的第一个敌人造成 50% 额外伤害。" },
    { ...DLC_META, name: "Spiked Discipline", nameCn: "痛苦管教", img: "dlc/passives/spiked-discipline.png",
      effect: "Each time a ball hits the bottom of the screen, it deals 50% extra damage on the next hit.",
      effectCn: "弹珠每次击中屏幕底部后，下一次命中额外造成 50% 伤害。" },
    { ...DLC_META, name: "Steel Bulwark", nameCn: "钢铁坚盾", img: "dlc/passives/steel-bulwark.png",
      effect: "Increase shield size by 20%.",
      effectCn: "护盾体积增大 20%。" },
    { ...DLC_META, name: "Teardrop Necklace", nameCn: "泪滴项链", img: "dlc/passives/teardrop-necklace.png",
      effect: "Balls deal 50% more damage when on a return trajectory.",
      effectCn: "弹珠在返航轨迹上额外造成 50% 伤害。" },
    { ...DLC_META, name: "Test Tube", nameCn: "试剂瓶", img: "dlc/passives/test-tube.png",
      effect: "Balls deal more damage the faster they move (up to 100%).",
      effectCn: "弹珠移动速度越快伤害越高（最高 100%）。" },
    { ...DLC_META, name: "Unkempt Cradle", nameCn: "杂乱摇篮", img: "dlc/passives/unkempt-cradle.png",
      effect: "Shots made while characters are facing each other have a 30% chance to shoot an extra baby ball straight forward.",
      effectCn: "角色面对面时发射有 30% 几率向前方额外射出 1 颗迷你弹珠。" },
    { ...DLC_META, name: "Wrapped Explosive", nameCn: "炸药包", img: "dlc/passives/wrapped-explosive.png",
      effect: "The first time balls hit a wall, they emit an explosion, dealing 20–30 to nearby enemies.",
      effectCn: "弹珠首次撞墙时引发爆炸，对附近敌人造成 20–30 点伤害。" }
  ];

  // ==================== 22 个 DLC 被动进化 (真实 PNG 图标 + 完整配方，简中官译校准) ====================
  const dlcPassiveEvolutions = [
    { ...DLC_META, name: "Baby Armor", nameCn: "迷你盔甲", components: ["Hand Me Downs", "Iron Onesie"], img: "dlc/passives/baby-armor.png",
      effect: "Each shot, launch 1–3 baby balls with the properties of the ball being shot.",
      effectCn: "每次发射时，额外射出 1–3 颗继承当前弹珠属性的迷你弹珠。" },
    { ...DLC_META, name: "Blood Kunai", nameCn: "鲜血苦无", components: ["Kunai", "Everflowing Goblet"], img: "dlc/passives/blood-kunai.png",
      effect: "Balls deal 0.6 of target's current health as bonus damage.",
      effectCn: "弹珠额外造成目标当前生命值 60%（0.6）的伤害。" },
    { ...DLC_META, name: "Charged Bow", nameCn: "高能之弓", components: ["Charged Bracelet", "Shortbow"], img: "dlc/passives/charged-bow.png",
      effect: "Area-of-effects trigger at the nearest enemy. Increase range of all ball area-of-effects by an extra 30%. Increase fire rate by 20%.",
      effectCn: "范围效果在最近敌人处触发；所有范围效果半径额外提高 30%；射速提高 20%。" },
    { ...DLC_META, name: "Cradle of Filth", nameCn: "污秽摇篮", components: ["Unkempt Cradle", "Baby Rattle"], img: "dlc/passives/cradle-of-filth.png",
      effect: "Shots made while characters are facing each other have a 60% chance to shoot an extra baby ball in a random direction.",
      effectCn: "角色面对面时发射有 60% 几率朝随机方向额外射出 1 颗迷你弹珠。" },
    { ...DLC_META, name: "Eldritch Dagger", nameCn: "怪力匕首", components: ["Eldritch Gauntlet", "Diamond Hilted Dagger"], img: "dlc/passives/eldritch-dagger.png",
      effect: "First hit after hitting a right wall creates an explosion that deals 30–50 damage to nearby enemies.",
      effectCn: "击中右侧墙壁后的首次命中会引发爆炸，对附近敌人造成 30–50 点伤害。" },
    { ...DLC_META, name: "Eyeless Spyglass", nameCn: "盲眼望远镜", components: ["Bent Spyglass", "Silver Blindfold"], img: "dlc/passives/eyeless-spyglass.png",
      effect: "Increase crit chance to 300% while you're looking backwards.",
      effectCn: "向后瞄准/朝向时暴击率提高至 300%。" },
    { ...DLC_META, name: "Handheld Rupture", nameCn: "爆裂之石", components: ["Cracked Cinderblock", "Fractured Boulder"], img: "dlc/passives/handheld-rupture.png",
      effect: "Whenever a special ball warps, emit an earthquake that deals 5–13 damage to nearby enemies. Increase area-of-effect damage and status effect damage by 20%.",
      effectCn: "特殊弹珠每次折跃时释放地震，对附近敌人造成 5–13 点伤害；范围与状态伤害提高 20%。" },
    { ...DLC_META, name: "Juggler's Wheel", nameCn: "杂耍圆环", components: ["Juggler's Club", "Wagon Wheel"], img: "dlc/passives/jugglers-wheel.png",
      effect: "Balls deal an extra 15–25 damage to nearby enemies in a large area upon first landing.",
      effectCn: "弹珠首次落地时对大范围附近敌人造成 15–25 点额外伤害。" },
    { ...DLC_META, name: "Levitating Rock", nameCn: "悬浮巨岩", components: ["Fractured Boulder", "Magic Staff"], img: "dlc/passives/levitating-rock.png",
      effect: "Increase area-of-effect damage and status effect damage by 20%.",
      effectCn: "范围伤害（地震、激光、闪电等）与状态效果伤害（燃烧、中毒等）提高 20%。" },
    { ...DLC_META, name: "Liquid Flame", nameCn: "流体火焰", components: ["Crystal Decanter", "Midnight Oil"], img: "dlc/passives/liquid-flame.png",
      effect: "Balls that hit flaming enemies light on fire and deal 20–30 bonus fire damage on the next hit. Orbiting balls are always on fire.",
      effectCn: "命中燃烧敌人会点燃弹珠，下次命中额外造成 20–30 火焰伤害；环绕弹珠常驻燃烧。" },
    { ...DLC_META, name: "Mystic Dipper", nameCn: "秘法大勺", components: ["Ancient Ladle", "Magic Staff"], img: "dlc/passives/mystic-dipper.png",
      effect: "Your combined ball has a 10% chance of birthing a copy of one of its components with each bounce. Increase area-of-effect damage by 40%.",
      effectCn: "合成球每次反弹有 10% 几率生出一颗组成球体副本；范围伤害提高 40%。" },
    { ...DLC_META, name: "Peacemaker", nameCn: "和平使者", components: ["Silver Revolver", "Silver Bullet"], img: "dlc/passives/peacemaker.png",
      effect: "Balls pierce and deal 100% extra damage to the first enemy they hit.",
      effectCn: "弹珠穿透并对命中的第一个敌人造成 100% 额外伤害。" },
    { ...DLC_META, name: "Reacher's Drill", nameCn: "突刺之钻", components: ["Hand Drill", "Reacher's Spear"], img: "dlc/passives/reachers-drill.png",
      effect: "After a ball loops around, increase its crit hit chance to 300%.",
      effectCn: "弹珠绕行一周后，其暴击率提高至 300%。" },
    { ...DLC_META, name: "Refracted Echo", nameCn: "折射回响", components: ["Refracting Glass", "Dynamite"], img: "dlc/passives/refracted-echo.png",
      effect: "After a special ball reaches its target position, 30% chance to spawn a clone from that position.",
      effectCn: "特殊弹珠到达目标位置后，有 30% 几率在该处生成分身。" },
    { ...DLC_META, name: "Relentless Whip", nameCn: "无情之鞭", components: ["Spiked Discipline", "Bottled Tornado"], img: "dlc/passives/relentless-whip.png",
      effect: "Each time a special ball hits the bottom of the screen, it launches 0–2 baby balls with its properties.",
      effectCn: "特殊弹珠每次击中屏幕底部时，发射 0–2 颗继承其属性的迷你弹珠。" },
    { ...DLC_META, name: "Sands of Time", nameCn: "时之沙", components: ["Test Tube", "Hourglass"], img: "dlc/passives/sands-of-time.png",
      effect: "Balls deal more damage the faster they move (up to 200%).",
      effectCn: "弹珠移动速度越快伤害越高（最高 200%）。" },
    { ...DLC_META, name: "Shadow Blade", nameCn: "暗影之刃", components: ["Kris Knife", "Ruby Hilted Dagger"], img: "dlc/passives/shadow-blade.png",
      effect: "Increase crit chance to 700% when hitting enemies in the back.",
      effectCn: "击中敌人背部时暴击率提高至 700%。" },
    { ...DLC_META, name: "Spiked Shield", nameCn: "尖刺之盾", components: ["Steel Bulwark", "Spiked Collar"], img: "dlc/passives/spiked-shield.png",
      effect: "Increase shield size by 50%. Whenever you bounce a special ball, eject a spike at a random enemy that deals 50–90.",
      effectCn: "护盾体积增大 50%；每次反弹特殊弹珠时向随机敌人射出尖刺造成 50–90 点伤害。" },
    { ...DLC_META, name: "Teardrop Dagger", nameCn: "泪滴匕首", components: ["Teardrop Necklace", "Sapphire Hilted Dagger"], img: "dlc/passives/teardrop-dagger.png",
      effect: "Balls deal 100% more damage and move 20 faster when on a return trajectory.",
      effectCn: "弹珠在返航轨迹上额外造成 100% 伤害且速度提升 20。" },
    { ...DLC_META, name: "Tilted Dagger", nameCn: "斜角匕首", components: ["Goniometer", "Emerald Hilted Dagger"], img: "dlc/passives/tilted-dagger.png",
      effect: "When balls hit enemies on their right side, increase crit chance to 600% and bounce horizontally.",
      effectCn: "击中敌人右侧时暴击率提高至 600% 并改为水平反弹。" },
    { ...DLC_META, name: "Vampire's Kiss", nameCn: "吸血鬼之吻", components: ["Rusted Blade", "Vampiric Sword"], img: "dlc/passives/vampires-kiss.png",
      effect: "Whenever bleed is applied, add 3 extra stacks. Dealing bleed damage has a 2% chance of healing 1 health.",
      effectCn: "每次施加流血额外附加 3 层；造成流血伤害时有 2% 几率恢复 1 点生命值。" },
    { ...DLC_META, name: "Volatile Explosive", nameCn: "烈性炸药", components: ["Wrapped Explosive", "Pressure Valve"], img: "dlc/passives/volatile-explosive.png",
      effect: "Enemies create a large explosion on death, dealing 40–60 damage to nearby enemies.",
      effectCn: "敌人死亡时引发大爆炸，对附近敌人造成 40–60 点伤害。" }
  ];

  // ==================== DLC 推荐流派 ====================
  const dlcStrategies = [
    {
      ...DLC_META,
      id: "dlc_beast_pack",
      name: "Beast Pack", nameCn: "野兽狂潮",
      type: SYNERGY_TYPE.SUMMON_ARMY,
      difficulty: 2,
      rating: 5,
      core: ["BEAST", "Wolfpack", "Werewolf"],
      synergy: ["Thunderbird", "Hedgehog", "Kaiju"],
      desc: "Attach multiple Beast evolutions to enemies simultaneously for relentless DPS, AoE lightning, and sustain.",
      descCn: "利用野兽系附着持续伤害机制，狼群多体附着 + 狼人吸血续航 + 雷鸟范围放电，形成高压输出。",
      mechanism: [
        { ball: "Wolfpack", role: "Multi-copy attach DPS", roleCn: "分身多体附着输出" },
        { ball: "Werewolf", role: "High DPS + HP sustain", roleCn: "高秒伤 + 击杀回血" },
        { ball: "Thunderbird", role: "Attached AoE lightning", roleCn: "附着型范围放电" }
      ]
    },
    {
      ...DLC_META,
      id: "dlc_hydro_quake",
      name: "Hydro Quake", nameCn: "海啸泥石流",
      type: SYNERGY_TYPE.AOE_COMBO,
      difficulty: 2,
      rating: 5,
      core: ["WATER", "Tsunami", "Mudslide"],
      synergy: ["Waterfall", "Water Bug", "Landslide"],
      desc: "Combine Water with Earthquake/Landslide/Force to flood the board with slow zones, waterfalls, and baby balls.",
      descCn: "以水球为核心串联海啸、泥石流与瀑布，在场地铺满持续范围伤害和减速区，并用击飞配合穿透清场。",
      mechanism: [
        { ball: "Tsunami", role: "Wide penetrating wave", roleCn: "大范围穿透清场" },
        { ball: "Mudslide", role: "Damage + slow zone", roleCn: "范围减速泥石流" },
        { ball: "Waterfall", role: "8s lingering AoE", roleCn: "8 秒持续瀑布伤害" }
      ]
    },
    {
      ...DLC_META,
      id: "dlc_forest_rot",
      name: "Forest Rot", nameCn: "枯木剧毒",
      type: SYNERGY_TYPE.DOT_STACK,
      difficulty: 2,
      rating: 4,
      core: ["WOOD", "Ivy", "Rot"],
      synergy: ["Ironwood", "Ash", "Fruit"],
      desc: "Ramp AoE damage with Ironwood, detonate 5-stack Ivy bursts, and execute tanky enemies with Rot.",
      descCn: "铁木越打范围伤害越高，常春藤叠满 5 层引爆群伤，腐烂对高血量敌人造成百分比斩杀。",
      mechanism: [
        { ball: "Ivy", role: "5-stack AoE burst", roleCn: "叠满 5 层引爆群伤" },
        { ball: "Rot", role: "% current HP burst", roleCn: "当前生命百分比爆发" },
        { ball: "Ironwood", role: "Scaling AoE (up to 300%)", roleCn: "成长型范围伤害（最高 300%）" }
      ]
    }
  ];

  // ==================== 社区热门 Mod（支持 Risen Ballbylon） ====================
  const COMMUNITY_MODS = [
    {
      id: "mod_combo_hover",
      name: "Combo Hover Preview (with Risen Ballbylon Support)",
      nameCn: "合成悬浮预览（支持升天球比伦 DLC）",
      source: "Nexus Mods",
      category: "QoL",
      categoryCn: "体验优化",
      desc: "Shows evolution and ingredient trees directly when hovering balls during level-up in-game, updated for Risen Ballbylon.",
      descCn: "升级选球时鼠标悬停即可直接预览合成配方与材料树，已适配 Risen Ballbylon DLC 新球。"
    },
    {
      id: "mod_exocet",
      name: "Exocet.Modpack",
      nameCn: "Exocet 综合扩展包",
      source: "Nexus Mods",
      category: "Overhaul",
      categoryCn: "规则/格子扩展",
      desc: "Custom rules, expanded equipment slots, and run pacing adjustments.",
      descCn: "支持自定义游戏规则、扩展装备槽位以及对局节奏调整。"
    },
    {
      id: "mod_blocklist",
      name: "Ball Blocklist",
      nameCn: "弹珠/被动禁用列表",
      source: "Nexus Mods",
      category: "QoL",
      categoryCn: "卡池筛选",
      desc: "Filter out unwanted balls and passives from your run's drop pool.",
      descCn: "可自定义屏蔽不想要的弹珠和被动，让目标合成流派更容易成型。"
    },
    {
      id: "mod_coop",
      name: "Local Co-op Rework",
      nameCn: "本地双人合作重制版",
      source: "Nexus Mods",
      category: "Gameplay",
      categoryCn: "玩法扩展",
      desc: "Adds full 2-player couch co-op with progression support.",
      descCn: "支持完整本地双人同屏合作游玩与进度共享。"
    }
  ];

  // 合并进全局 GAME_DATA 和 STRATEGIES，并预计算 tagsData
  const computeTags = (item) => {
    item.tagsData = (item.tags && item.tags.length > 0) ? item.tags.map(t => t.id).join(",") : "";
  };

  if (typeof GAME_DATA !== "undefined") {
    dlcBaseBalls.forEach(b => { computeTags(b); GAME_DATA.baseBalls.push(b); });
    dlcEvolutions.forEach(e => { computeTags(e); GAME_DATA.evolutions.push(e); });
    dlcAdvancedEvolutions.forEach(e => { computeTags(e); GAME_DATA.advancedEvolutions.push(e); });
    dlcBaseItems.forEach(i => { computeTags(i); GAME_DATA.baseItems.push(i); });
    dlcPassiveEvolutions.forEach(e => { computeTags(e); GAME_DATA.passiveEvolutions.push(e); });
  }

  if (typeof STRATEGIES !== "undefined") {
    dlcStrategies.forEach(s => STRATEGIES.push(s));
  }

  if (typeof window !== "undefined") {
    window.COMMUNITY_MODS = COMMUNITY_MODS;
    window.DLC_SUMMARY = {
      name: "Risen Ballbylon",
      nameCn: "升天球比伦",
      releaseDate: "2026-11-13",
      baseBallsCount: dlcBaseBalls.length,
      matrixEvosCount: dlcEvolutions.length,
      advancedEvosCount: dlcAdvancedEvolutions.length,
      baseItemsCount: dlcBaseItems.length,
      passiveEvosCount: dlcPassiveEvolutions.length
    };
  }
})();
