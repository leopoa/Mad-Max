var M = Object.defineProperty;
var O = (a, e, t) => e in a ? M(a, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : a[e] = t;
var w = (a, e, t) => (O(a, typeof e != "symbol" ? e + "" : e, t), t);
function c(...a) {
  return `THEWALKINGDEAD.${a.join(".")}`;
}
function d(...a) {
  return game.i18n.localize(c(...a));
}
class h extends Die {
  constructor(e) {
    e.faces = 6, super(e);
  }
  /** @override */
  get total() {
    return this.results.length;
  }
  /** @override */
  getResultLabel(e) {
    return {
      1: '<img src="systems/mad-max/assets/dice/base-0.png" />',
      2: '<img src="systems/mad-max/assets/dice/base-0.png" />',
      3: '<img src="systems/mad-max/assets/dice/base-0.png" />',
      4: '<img src="systems/mad-max/assets/dice/base-0.png" />',
      5: '<img src="systems/mad-max/assets/dice/base-0.png" />',
      6: '<img src="systems/mad-max/assets/dice/base-6.png" />'
    }[e.result];
  }
}
/** @override */
w(h, "DENOMINATION", "w");
class m extends Die {
  constructor(e) {
    e.faces = 6, super(e);
  }
  /** @override */
  get total() {
    return this.results.length;
  }
  /** @override */
  getResultLabel(e) {
    return {
      1: '<img src="systems/mad-max/assets/dice/stress-1.png" />',
      2: '<img src="systems/mad-max/assets/dice/stress-0.png" />',
      3: '<img src="systems/mad-max/assets/dice/stress-0.png" />',
      4: '<img src="systems/mad-max/assets/dice/stress-0.png" />',
      5: '<img src="systems/mad-max/assets/dice/stress-0.png" />',
      6: '<img src="systems/mad-max/assets/dice/stress-6.png" />'
    }[e.result];
  }
}
/** @override */
w(m, "DENOMINATION", "s");
function N(a) {
  a.addColorset(
    {
      name: "TWD",
      description: "TWD",
      category: "Colors",
      foreground: ["#ffffff"],
      background: ["#000000"],
      outline: "black",
      texture: "none"
    },
    "preferred"
  ), a.addColorset(
    {
      name: "TWDStress",
      description: "TWDStres",
      category: "Colors",
      foreground: ["#000000"],
      background: ["#AC2929"],
      outline: "#AC2929",
      texture: "none"
    },
    "preferred"
  ), a.addSystem({ id: "thewalkingdead", name: "The Walking Dead" }, "preferred"), a.addDicePreset({
    type: "dw",
    labels: [
      "systems/mad-max/assets/dice/base-0.png",
      "systems/mad-max/assets/dice/base-0.png",
      "systems/mad-max/assets/dice/base-0.png",
      "systems/mad-max/assets/dice/base-0.png",
      "systems/mad-max/assets/dice/base-0.png",
      "systems/mad-max/assets/dice/base-6.png"
    ],
    colorset: "TWD",
    system: "thewalkingdead"
  }), a.addDicePreset({
    type: "ds",
    labels: [
      "systems/mad-max/assets/dice/stress-1.png",
      "systems/mad-max/assets/dice/stress-0.png",
      "systems/mad-max/assets/dice/stress-0.png",
      "systems/mad-max/assets/dice/stress-0.png",
      "systems/mad-max/assets/dice/stress-0.png",
      "systems/mad-max/assets/dice/stress-6.png"
    ],
    colorset: "TWDStress",
    system: "thewalkingdead"
  });
}
async function b({
  actor: a,
  pool: e,
  stress: t = 0,
  penalties: s = 0,
  label: r = "",
  item: i = void 0
}) {
  const l = await renderTemplate("systems/mad-max/templates/dialogs/roll.hbs", {
    showPassive: !i
  }), n = {
    roll: {
      icon: '<i class="fas fa-check"></i>',
      label: d("rolls", "roll"),
      callback: async (o) => {
        const u = parseInt(o.find("#twd-roll-mod")[0].value) || 0, p = i ? !1 : o.find("#twd-roll-passive")[0].checked;
        await v({
          actor: a,
          pool: e,
          stress: t,
          penalties: s,
          label: r,
          modifier: u,
          passive: p,
          item: i
        });
      }
    },
    cancel: {
      icon: '<i class="fas fa-times"></i>',
      label: d("cancel")
    }
  };
  new Dialog({
    title: `${d("rolls", "roll")}: ${r}`,
    content: l,
    buttons: n,
    default: "roll"
  }).render(!0);
}
async function H(a, e) {
  const t = await renderTemplate("systems/mad-max/templates/dialogs/roll.hbs", {
    showRange: e.system.ranged
  }), s = {
    roll: {
      icon: '<i class="fas fa-check"></i>',
      label: d("rolls", "roll"),
      callback: async (r) => {
        const i = parseInt(r.find("#twd-roll-mod")[0].value) || 0;
        let l;

        console.log(a);
        console.log(e);
        console.log('-------------------------------------------------------------------------------------------');

        l = e.system.ranged ?  "ranged_combat" : "close_combat";

        console.log(e.system.ranged);
        console.log(l);
        console.log('-------------------------------------------------------------------------------------------');

        if (e && e.system && e.system.explosive) {
          l = "explosive";

          await v({
            actor: a,
            pool: (e.system.bonus || 0),
            stress: 0,
            penalties: 0,
            label: e.name,
            modifier: i,
            item: e
          });

        } else if (a.type === 'npc') {          

          await v({
            actor: a,
            pool: a.pool(l),
            stress: 0,
            penalties: 0,
            label: e.name,
            modifier: i,
            item: e
          });

        } else {          

          await v({
            actor: a,
            pool: a.pool(l) + (e.system.bonus || 0),
            stress: a.system.stress.value,
            penalties: a.penalties(l),
            label: e.name,
            modifier: i,
            item: e
          });

        }    

      }
    },
    cancel: {
      icon: '<i class="fas fa-times"></i>',
      label: d("cancel")
    }
  };
  new Dialog({
    title: `${d("rolls", "roll")}: ${e.name}`,
    content: t,
    buttons: s,
    default: "roll"
  }).render(!0);
}
async function v({
  actor: a,
  pool: e,
  stress: t = 0,
  penalties: s = 0,
  label: r = "",
  modifier: i = 0,
  passive: l = !1,
  item: n = void 0
}) {
  e = (Number(e) || 0) + (Number(s) || 0) + i, t = Number(t) || 0, e <= 0 && (e = 1);

  // MODIFICAÇÃO: Primeira rolagem NÃO usa stress dice, maneira que adicionava dados de stress na rolagem
  t = 0; // Descomente esta linha se quiser SEMPRE ignorar stress na primeira rolagem


  const o = await new Roll(`${e}dw + ${t}ds`, {}).evaluate(), u = f(o), p = k(o) > 0;
  n && (r = n.name);
  const C = {
    label: i ? `${r} (${i > 0 ? "+" : ""}${i})` : r,
    results: y(o),
    successes: u,
    successLabel: u === 1 ? c("rolls", "success") : c("rolls", "successes"),
    success: u > 0,
    messedUp: p,
    fail: u === 0,
    canPush: a.type === "character" && !p && u < e + t && !l,
    item: n
  }, A = await renderTemplate("systems/mad-max/templates/roll/stat.hbs", C);
  let g = {
    user: game.user.id,
    speaker: ChatMessage.getSpeaker({
      alias: a.data.name,
      actor: a
    }),
    type: CONST.CHAT_MESSAGE_TYPES.ROLL,
    roll: o,
    rollMode: game.settings.get("core", "rollMode"),
    content: A
  };
  return ["gmroll", "blindroll"].includes(g.rollMode) ? g.whisper = ChatMessage.getWhisperRecipients("GM") : g.rollMode === "selfroll" && (g.whisper = [game.user]), ChatMessage.create(g), null;
}

async function testePericia({
  actor: a,
  pool: e,
  stress: t = 0,
  penalties: s = 0,
  label: r = "",
  modifier: i = 0,
  passive: l = !1,
  item: n = void 0
}) {
  e = (Number(e) || 0) + (Number(s) || 0) + i, t = Number(t) || 0, e <= 0 && (e = 1);
  const o = await new Roll(`${e}dw + ${t}ds`, {}).evaluate(), u = f(o), p = k(o) > 0;
  n && (r = n.name);
  const C = {
    label: i ? `${r} (${i > 0 ? "+" : ""}${i})` : r,
    results: y(o),
    successes: u,
    successLabel: u === 1 ? c("rolls", "success") : c("rolls", "successes"),
    success: u > 0,
    messedUp: p,
    fail: u === 0,
    canPush: a.type === "character" && !p && u < e + t && !l,
    item: n
  }, A = await renderTemplate("systems/mad-max/templates/roll/stat.hbs", C);
  let g = {
    user: game.user.id,
    speaker: ChatMessage.getSpeaker({
      alias: a.data.name,
      actor: a
    }),
    type: CONST.CHAT_MESSAGE_TYPES.ROLL,
    roll: o,
    rollMode: game.settings.get("core", "rollMode"),
    content: A
  };
  return ["gmroll", "blindroll"].includes(g.rollMode) ? g.whisper = ChatMessage.getWhisperRecipients("GM") : g.rollMode === "selfroll" && (g.whisper = [game.user]), ChatMessage.create(g), null;
}

// , i = D(e, m) + 1, maneira que adicionava dados de stress na rolagem
async function E(a, e, t, s = void 0) {
  const r = D(e, h), i = D(e, m), l = await new Roll(`${r}dw + ${i}ds`, {}).evaluate(), n = f(l) + f(e), o = k(l) > 0, u = {
    label: t,
    results: y(e),
    pushResults: y(l, e),
    successes: n,
    successLabel: n === 1 ? c("rolls", "success") : c("rolls", "successes"),
    success: n > 0,
    messedUp: o,
    fail: n === 0,
    canPush: !1,
    pushed: !0,
    item: s
  };
  game.dice3d && await game.dice3d.showForRoll(
    l,
    a.user,
    !0,
    a.whisper,
    a.blind,
    a._id,
    a.speaker
  );
  const p = await renderTemplate("systems/mad-max/templates/roll/stat.hbs", u);
  a.update({ content: p });
}
async function W(a, e) {
  e.find("button.twd-roll-push").click(async (t) => {
    t.preventDefault();
    const s = game.actors.get(a.speaker.actor);
    if (!s)
      return;
    s.type === "character" && s.system.stress.value < 11 && s.update({ "system.stress.value": s.system.stress.value + 1 });
    const r = e.find("h3").text(), i = e.find(".twd-roll-item"), l = i.length > 0 ? JSON.parse(i[0].dataset.item) : void 0;
    await E(a, a.rolls[0], r, l);
  });
}
function f(a) {
  let e = 0;
  for (let t of a.terms)
    if (t instanceof h || t instanceof m)
      for (let s of t.results)
        s.result === 6 && e++;
  return e;
}
function D(a, e) {
  let t = 0;
  for (let s of a.terms)
    if (s instanceof e)
      for (let r of s.results)
        r.result < 6 && t++;
  return t;
}
function k(a) {
  let e = 0;
  for (let t of a.terms)
    if (t instanceof m)
      for (let s of t.results)
        s.result === 1 && e++;
  return e;
}
function y(a, e = { terms: [] }) {
  const t = { base: [], stress: [] };
  for (let s of e.terms)
    s instanceof h && t.base.push(...s.results.map((r) => r.result).filter((r) => r === 6)), s instanceof m && t.stress.push(...s.results.map((r) => r.result).filter((r) => r === 6));
  for (let s of a.terms)
    s instanceof h && t.base.push(...s.results.map((r) => r.result)), s instanceof m && t.stress.push(...s.results.map((r) => r.result));
  return t;
}
async function I(a, e = d("rolls", "custom_roll"), t = void 0) {
  const s = await new Roll(`${a}dw`, {}).evaluate(), r = f(s), i = k(s) > 0, l = {
    label: e,
    results: y(s),
    successes: r,
    successLabel: r === 1 ? c("rolls", "success") : c("rolls", "successes"),
    success: r > 0,
    messedUp: i,
    fail: r === 0,
    canPush: !1,
    item: t
  }, n = await renderTemplate("systems/mad-max/templates/roll/stat.hbs", l);
  let o = {
    user: game.user.id,
    type: CONST.CHAT_MESSAGE_TYPES.ROLL,
    roll: s,
    rollMode: game.settings.get("core", "rollMode"),
    content: n
  };
  return ["gmroll", "blindroll"].includes(o.rollMode) ? o.whisper = ChatMessage.getWhisperRecipients("GM") : o.rollMode === "selfroll" && (o.whisper = [game.user]), ChatMessage.create(o), null;
}
class S extends Actor {
  static async create(e, t = {}) {
    e.prototypeToken = e.prototypeToken || {};
    let s = {};
    return e.type === "character" && (s = {
      actorLink: !0,
      disposition: 1,
      vision: !0
    }), mergeObject(e.prototypeToken, s, { overwrite: !1 }), super.create(e, t);
  }
  /** @override */
  _preCreate() {
    return this.updateSource({ img: `systems/mad-max/assets/actors/${this.type}.jpg` }), Promise.resolve();
  }
  /**
   * @override
   * Augment the basic actor data with additional dynamic data. Typically,
   * you'll want to handle most of your calculated/derived data in this step.
   * Data calculated in this step should generally not exist in template.json
   * (such as ability modifiers rather than ability scores) and should be
   * available both inside and outside of character sheets (such as if an actor
   * is queried and has a roll executed directly from it).
   */
  prepareDerivedData() {
    const e = this.data;
    e.flags.thewalkingdead, this._prepareStats(e);
  }
  async createDocuments(e, t) {
    super.createDocuments(e, t);
  }
  _prepareStats(e) {
    if (e.type !== "character" && e.type !== "npc")
      return;
    const t = e.system, s = Object.keys(t.skills).map((r) => ({
      ...t.skills[r],
      value: t.skills[r].value || 0,
      label: c("skills", r),
      key: r
    }));
    t.stats = Object.keys(t.attributes).map((r) => ({
      key: r,
      label: c("attributes", r),
      value: t.attributes[r].value || 0,
      skills: s.filter((i) => i.attribute === r)
    }));
  }
  penalties(e) {
    if (e) {
      let t = 0;
      // Penalidade de armadura
      if (e === "mobility") {
        t = this.items.filter((s) => s.type === "armor" && s.system.equipped)
                     .reduce((s, r) => s + (Number(r.system.penalty) || 0), 0);
      }
      
      // Penalidade de Ferimentos
      const injuryPenalty = this.items.filter((s) => s.type === "injury")
                                     .reduce((s, r) => s + (Number(r.system.penalty) || 0), 0);
      
      // Penalidade vinda de Talentos (conforme implementado anteriormente)
      const talentPenalty = this.items.filter((s) => s.type === "talent" && s.system.penaltySkill === e)
                                     .reduce((s, r) => s + (Number(r.system.penaltyValue) || 0), 0);

      return injuryPenalty + talentPenalty + t;
    }
    return 0;
  }
  pool(e) {
    console.log('--- poll ' + e);
    console.log(e);
    
    if(e) return this.system.skills[e].value + this.system.attributes[this.system.skills[e].attribute].value;
    
    return 0;
  }

async rollArmadura(e, t = 0, s = void 0) {
    console.log('--- roll armadura ');
    
    let prot = s.system.protection;
    let pen = s.system.penalty * -1;

    console.log(prot);
    console.log(pen);
    console.log(prot > pen);

    const dados = prot > pen ? prot - pen : 0;

    const roll = new Roll(`${dados}d6`);

    await roll.evaluate({ async: true });
    let chatData = {};
    let html = '';

    const result = roll.total;
    const falha = !roll.terms[0].results.some(r => r.result === 6);

    if(prot > pen){ 

      html = `
        <div class="twd-roll roll-stat roll-item">
          <h3>
              <img src="systems/mad-max/assets/items/armor.jpg" alt="New Armor">
              <span>${t}</span>
          </h3>

          <div class="twd-roll-dice">
              ${roll.terms[0].results.map(r => `
                <span class="twd-dice twd-dice-base twd-dice-base-${r.result}"></span>
              `).join("")}
          </div>

          <div class="twd-roll-item" data-item='${JSON.stringify({
            img: "systems/mad-max/assets/items/armor.jpg",
            name: t,
            system: {
              description: "",
              protection: prot,
              penalty: pen,
              equipped: true,
              storage: ""
            }
          })}'></div>

          <div class="twd-roll-result ${falha ? "twd-roll-fail" : "twd-roll-success"}">
              ${falha ? "Falha" : "Sucesso"}
          </div>

        </div>
        `;

    } else {

      html = `
          <div class="twd-roll roll-stat roll-item">
            <h3>
                <img src="systems/mad-max/assets/items/armor.jpg" alt="New Armor">
                <span>${t}</span>
            </h3>

            <div class="twd-roll-dice">
              
            </div>

            <div class="twd-roll-result twd-roll-fail>
                
            </div>

            <button class="twd-roll-push">  Armadura quebrada!</button>
          </div>
          `;          
    }

    await roll.toMessage({
      speaker: ChatMessage.getSpeaker({ actor: this }),            
      content: html
    });
      
  }

   async rollSkill(e, t = 0, s = void 0) {
    console.log('--- roll skill ' + e);
    var i;
    const r = this.system;

    // --- NOVA LÓGICA DE BÔNUS DE TALENTO ---
    // Busca bônus de talentos que possuam esta perícia 'e' selecionada
    const talentBonus = this.items
      .filter(item => item.type === "talent" && item.system.skill === e)
      .reduce((total, item) => total + (Number(item.system.bonus) || 0), 0);
    // ---------------------------------------

    await b({
      actor: this,
      // Aqui somamos o bônus do talento ao pool original e ao modificador manual (t)
      pool: this.pool(e) + t + talentBonus, 
      stress: ((i = r.stress) == null ? void 0 : i.value) || 0,
      penalties: this.penalties(e),
      label: s ? s.name : game.i18n.localize(c("skills", e)),
      item: s
    });
  }

  async rollPericia(e, t = 0, s = void 0) {
    var i;
    const r = this.system;
    await b({
      actor: this,
      pool: e,
      stress: ((i = r.stress) == null ? void 0 : i.value) || 0,
      penalties: t,
      label: s ? s.name : game.i18n.localize(c("skills", e)),
      item: s
    });
  }

  async rollAttribute(e) {
    var s;
    const t = this.system;
    await b({
      actor: this,
      pool: t.attributes[e].value,
      stress: ((s = t.stress) == null ? void 0 : s.value) || 0,
      penalties: this.penalties(e),
      label: game.i18n.localize(c("attributes", e))
    });
  }
}
class T extends Item {
  /** @override */
  _preCreate() {
    return this.updateSource({ img: `systems/mad-max/assets/items/${this.type}.jpg` }), Promise.resolve();
  }
  /**
   * Prepare a data object which is passed to any Roll formulas which are created related to this Item
   * @private
   */
  getRollData() {
    if (!this.actor)
      return null;
    const e = this.actor.getRollData();
    return e.item = foundry.utils.deepClone(this.system), e;
  }
  async show() {
    const e = ChatMessage.getSpeaker({ actor: this.actor }), t = game.settings.get("core", "rollMode"), s = await renderTemplate(
      "systems/mad-max/templates/roll/item.hbs",
      this
    );
    return await ChatMessage.create({
      speaker: e,
      rollMode: t,
      content: s
    });
  }
  async roll() {
    if (!this.actor)
      return ui.notifications.error(d("errors", "item_no_actor"));
    switch (this.type) {
      case "gear":
        return await this._rollGear();
      case "weapon":
        return await this._rollWeapon();
      case "armor":
        return await this._rollArmor();
      case "talent":
        return await this._rollTalent();
      default:
        return await this.show();
    }
  }
  async _rollArmor() {
    await this.actor.rollArmadura(this.system.protection, this.name, this.prepareChatData());
  }
  async _rollGear() {
    if (!this.system.skill)
      return ui.notifications.error(d("errors", "gear_no_skill"));
    await this.actor.rollSkill(this.system.skill, this.system.bonus, this.prepareChatData());
  }
  async _rollTalent() {
    if (!this.system.skill)
      return await this.show();

    // CORREÇÃO: Garantir que capturamos o bônus e a perícia do objeto system
    const bonus = Number(this.system.bonus) || 0;
    const skill = this.system.skill;

    console.log("----------");
    console.log("bonus " + bonus);
    console.log("skill" + skill);
    console.log("----------");

    if (skill === "pericia") {
      // Rolagem de perícia de classe usando o bônus como pool base
      await this.actor.rollPericia(bonus, 0, this.prepareChatData());
    } else {
      // Rolagem de perícia comum somando o bônus do talento
      await this.actor.rollSkill(skill, bonus, this.prepareChatData());
    }
  }
  prepareChatData() {
    return {
      img: this.img,
      name: this.name,
      data: JSON.stringify({
        img: this.img,
        name: this.name,
        system: this.system
      }),
      system: this.system
    };
  }
  async _rollWeapon() {
    await H(this.actor, this.prepareChatData());
  }
}
class j extends ActorSheet {
  /** @override */
  static get defaultOptions() {
    return mergeObject(super.defaultOptions, {
      classes: ["thewalkingdead", "sheet", "actor"],
      template: "systems/mad-max/templates/actor/actor-sheet.hbs",
      width: 700,
      height: 600,
      tabs: [
        { navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "features" }
      ]
    });
  }
  /** @override */
  get template() {
    return `systems/mad-max/templates/actor/actor-${this.actor.data.type}-sheet.hbs`;
  }
  /** @override */
  async _onDropItemCreate(e) {
    console.log(' -------------------11111')
    console.log(e);
    const t = e.type;
    return {
      character: ["gear", "weapon", "armor", "talent", "injury", "mutant"],
      vehicle: [],
      npc: ["gear", "weapon", "armor"],
      haven: ["project"]
    }[this.actor.type].includes(t) ? super._onDropItemCreate(e) : !1;
  }
  /* -------------------------------------------- */
  /** @override */
  getData() {
    const e = super.getData();
    return e.system = e.actor.system, e.flags = e.actor.flags, this.actor.type == "character" && (this._prepareItems(e), this._prepareCharacterData(e)), this.actor.type == "npc" && this._prepareItems(e), e.rollData = e.actor.getRollData(), e;
  }
  /**
   * Organize and classify Items for Character sheets.
   *
   * @param {Object} actorData The actor to prepare.
   *
   * @return {undefined}
   */
  _prepareCharacterData(e) {
  }
  /**
   * Organize and classify Items for Character sheets.
   *
   * @param {Object} actorData The actor to prepare.
   *
   * @return {undefined}
   */
  _prepareItems(e) {
    e.gear = [], e.talents = [], e.injuries = [], e.weapons = [], e.armor = [], e.storedGear = [];
    for (let t of e.items)
      switch (t.img = t.img || DEFAULT_TOKEN, t.type) {
        case "injury":
          e.injuries.push(t);
          break;
        case "gear":
        case "weapon":
        case "armor":
          t.data.equipped ? t.type === "gear" ? e.gear.push(t) : t.type === "weapon" ? e.weapons.push(t) : t.type === "armor" && e.armor.push(t) : e.storedGear.push(t);
          break;
        case "mutant":
        case "talent":
          e.talents.push(t);
      }
  }
  /* -------------------------------------------- */
  /** @override */
  activateListeners(e) {
    console.log("Ativando listeners..........................");

    super.activateListeners(e);

    e.find(".roll-attr").click(async (t) => await this._rollAttribute(t));
    e.find(".roll-skill").click(async (t) => await this._rollSkill(t));

    // ADICIONADO: Listener para o dado customizado com imagem 12345
    e.find(".custom-d6-roll").click(async (t) => await this._rollCustomD6(t));
    e.find(".rollStressTest").click(async (t) => await this._rollStressTest(t));
    e.find(".rollPodridaoTest").click(async (t) => await this._rollPodridaoTest(t));

    if (["character", "npc", "vehicle"].includes(this.actor.type)) {
      e.find(".drive-check").click(async () => await this._toggleDrive());
      e.find(".char-box").click(async (t) => await this._setTrackBoxValue(t));
    }

    e.find(".item-edit").click((t) => {
      const s = $(t.currentTarget).parents(".item");
      this.actor.items.get(s.data("itemId")).sheet.render(true);
    });

    e.find(".item-expand").click((t) => {
      const s = $(t.currentTarget).parents(".item");
      const r = this.actor.items.get(s.data("itemId"));
      r.update({ "system.expanded": !r.system.expanded });
    });

    if (this.isEditable) {
      e.find(".item-create").click(this._onItemCreate.bind(this));
      e.find(".item-delete").click((t) => {
        const s = $(t.currentTarget).parents(".item");
        this.actor.items.get(s.data("itemId")).delete();
        s.slideUp(200, () => this.render(false));
      });
      e.find(".item-roll").click((t) => {
        const s = $(t.currentTarget).parents(".item");
        this.actor.items.get(s.data("itemId")).roll();
      });
      e.find(".item-show").click((t) => {
        const s = $(t.currentTarget).parents(".item");
        this.actor.items.get(s.data("itemId")).show();
      });

      e.find(".item-show-weapons").click(async () => {
        
          const items = this.actor.items;

          const content = items.map(item => {
            return `<div class="item" data-item-id="${item.id}" draggable="true"> 
                      <a class="content-link" draggable="true" data-uuid="${item.uuid}">
                        <i class="fas fa-suitcase"></i> ${item.name}
                      </a>
                    </div><br/>`;
          }).join("");

          ChatMessage.create({
            user: game.user.id,
            speaker: ChatMessage.getSpeaker({ actor: this.actor }),
            content: `<div class="twd-items-list" style="margin:10px;">${content}</div>`,
            type: CONST.CHAT_MESSAGE_TYPES.OTHER
          });
        

      });


    }

    if (this.actor.isOwner) {
      e.find("li.item").each((t, s) => {
        if (!s.classList.contains("item-header")) {
          s.setAttribute("draggable", true);
          s.addEventListener("dragstart", (r) => this._onDragStart(r), false);
        }
      });
    }
  }

  // ADICIONADO: Método para rolagem do dado customizado D6
  async _rollCustomD6(e) {
    e.preventDefault();
    
    // Criar HTML do diálogo com radio buttons 1-10 numa linha e 11-20 em outra
    const content = `
        <style>
        .dialog-container {
            border: 2px solid #4b4a45;
            padding: 10px;
            border-radius: 5px;
            background: #1e1e1e;
            max-width: 500px;
            color: #f0f0f0;
        }
        .dialog-container h3 {
            margin-top: 0;
            color: #ff6400;
            border-bottom: 1px solid #4b4a45;
            padding-bottom: 5px;
        }
        .stress-line {
            display: flex;
            gap: 8px;
            margin-top: 10px;
            flex-wrap: nowrap;
            justify-content: center;
        }
        .stress-line label {
            flex: 0 0 30px;
            height: 30px;
            background: #444;
            border-radius: 5px;
            cursor: pointer;
            color: white;
            font-weight: bold;
            user-select: none;
            display: flex;
            justify-content: center;
            align-items: center;
            transition: background 0.3s ease;
        }
        .stress-line input[type="radio"] {
            display: none;
        }
        .stress-line input[type="radio"]:checked + label {
            background: #28a745;
            color: white;
            font-weight: bold;
        }
        p {
            margin: 0;
        }
        </style>

        <div class="dialog-container">
        <h3>Selecione a quantidade de dados que deseja:</h3>
        <div class="stress-line">
            ${[...Array(10)].map((_, i) => `
            <input type="radio" name="stress" id="stress${i+1}" value="${i+1}" ${i === 0 ? 'checked' : ''}>
            <label for="stress${i+1}">${i+1}</label>
            `).join('')}
        </div>
        <div class="stress-line">
            ${[...Array(10)].map((_, i) => {
                const val = i + 11;
                return `
                <input type="radio" name="stress" id="stress${val}" value="${val}">
                <label for="stress${val}">${val}</label>
                `;
            }).join('')}
        </div>
        </div>
    `;

    // Abrir diálogo e aguardar escolha do jogador
    const qtdDados = await new Promise((resolve) => {
        new Dialog({
            title: "Rolagem de Dado Customizado",
            content,
            buttons: {
                ok: {
                    label: "Confirmar",
                    callback: (html) => {
                        const selected = html.find('input[name="stress"]:checked').val();
                        resolve(parseInt(selected));
                    }
                },
                cancel: {
                    label: "Cancelar"
                }
            },
            default: "ok"
        }).render(true);
    });

    if (!qtdDados) return; // Usuário cancelou

    // Rolar os dados individualmente
    const resultados = [];
    for (let i = 0; i < qtdDados; i++) {
        const roll = new Roll("1d6").evaluate({ async: false });
        resultados.push(roll.total);
    }

    const total = resultados.reduce((acc, val) => acc + val, 0);
    const sucessos = resultados.filter(r => r === 6).length;
    const falhas = resultados.filter(r => r === 1).length;

    const dadosHTML = resultados.map((r) => {
        let bgColor = "#333";
        if (r === 6) bgColor = "#28a745";     // Sucesso em verde
        else if (r === 1) bgColor = "#c0392b"; // Falha em vermelho

        return `<span style="display:inline-block;width:28px;text-align:center;margin:2px;padding:4px;background:${bgColor};border-radius:4px;color:#fff;">${r}</span>`;
    }).join('');

    // Criar mensagem de resultado formatada
    let message = `
        <div style="border: 2px solid #4b4a45; padding: 10px; border-radius: 5px; background: #1e1e1e; max-width: 500px;">
        <h2 style="margin: 0; color: #ff6400; padding-bottom: 5px;">🎲 Dados Rolados</h2>
        <p style="color:white;">Quantidade de dados: <strong>${qtdDados}</strong></p>
        <div style="margin-top: 10px; font-size: 1.2em;">${dadosHTML}</div>
        <hr style="border: none; border-top: 1px solid #666; margin: 10px 0;">
        <p style="color:white;"><strong>🎯 Sucessos (6):</strong> ${sucessos}</p>
        <p style="color:white;"><strong>💀 Falhas (1):</strong> ${falhas}</p>
        <p style="color:white;"><strong>📊 Total somado:</strong> ${total}</p>
        </div>
    `;

    // Enviar mensagem no chat
    ChatMessage.create({
        user: game.user.id,
        speaker: ChatMessage.getSpeaker({ actor: this.actor }),
        content: message
    });
  }
  

  async _rollStressTest(actor, label = "") {

    if (!actor) {
      ui.notifications.error("Nenhum personagem selecionado!");
      return;
    }
    
    console.log('------------');
    console.log(this.system);
    console.log(this.actor);
    console.log(this.actor.system);
    console.log('------------');

    const qtdDados = this.actor.system.stress.value || 0;
    
    if (qtdDados <= 0) {
      ui.notifications.warn("O personagem não tem mutação!");
      return;
    }
  
    // Rolar os dados individualmente
    const resultados = [];
    for (let i = 0; i < qtdDados; i++) {
        const roll = new Roll("1d6").evaluate({ async: false });
        resultados.push(roll.total);
    }

    const total = resultados.reduce((acc, val) => acc + val, 0);
    const sucessos = resultados.filter(r => r === 6).length;
    const falhas = resultados.filter(r => r === 1).length;

    const dadosHTML = resultados.map((r) => {
        let bgColor = "#333";
        if (r === 6) bgColor = "#28a745";     // Sucesso em verde
        else if (r === 1) bgColor = "#c0392b"; // Falha em vermelho

        return `<span style="display:inline-block;width:28px;text-align:center;margin:2px;padding:4px;background:${bgColor};border-radius:4px;color:#fff;">${r}</span>`;
    }).join('');

    
    // Criar mensagem de resultado formatada
    let message = `
        <div style="border: 2px solid #4b4a45; padding: 10px; border-radius: 5px; background: #1e1e1e; max-width: 500px;">
        <h2 style="margin: 0; color: #ff6400; padding-bottom: 5px;">🎲 Dados Mutação</h2>
        <p style="color:white;">Quantidade de dados: <strong>${qtdDados}</strong></p>
        <div style="margin-top: 10px; font-size: 1.2em;">${dadosHTML}</div>
        <hr style="border: none; border-top: 1px solid #666; margin: 10px 0;">
        <p style="color:white;"><strong>🎯 Sucessos (6):</strong> ${sucessos}</p>
        <p style="color:white;"><strong>💀 Falhas (1):</strong> ${falhas}</p>        
        </div>
    `;
    
    // Enviar mensagem no chat
    ChatMessage.create({
        user: game.user.id,
        speaker: ChatMessage.getSpeaker({ actor: this.actor }),
        content: message
    });

  }



  async _rollPodridaoTest(actor) {

    if (!actor) {
      ui.notifications.error("Nenhum personagem selecionado!");
      return;
    }
    
    console.log('------------');
    console.log(this.system);
    console.log(this.actor);
    console.log(this.actor.system);
    console.log('------------');

    const qtdDados = this.actor.system.experience.current || 0;
    
    if (qtdDados <= 0) {
      ui.notifications.warn("O personagem não tem podridão!");
      return;
    }
  
    // Rolar os dados individualmente
    const resultados = [];
    for (let i = 0; i < qtdDados; i++) {
        const roll = new Roll("1d6").evaluate({ async: false });
        resultados.push(roll.total);
    }

    const total = resultados.reduce((acc, val) => acc + val, 0);
    const sucessos = resultados.filter(r => r === 6).length;
    const falhas = resultados.filter(r => r === 1).length;

    const dadosHTML = resultados.map((r) => {
        let bgColor = "#333";        
        if (r === 1) bgColor = "#c0392b"; // Falha em vermelho

        return `<span style="display:inline-block;width:28px;text-align:center;margin:2px;padding:4px;background:${bgColor};border-radius:4px;color:#fff;">${r}</span>`;
    }).join('');

    
    // Criar mensagem de resultado formatada
    let message = `
        <div style="border: 2px solid #4b4a45; padding: 10px; border-radius: 5px; background: #1e1e1e; max-width: 500px;">
        <h2 style="margin: 0; color: #ff6400; padding-bottom: 5px;">🎲 Dados Podridão</h2>
        <p style="color:white;">Quantidade de dados: <strong>${qtdDados}</strong></p>
        <div style="margin-top: 10px; font-size: 1.2em;">${dadosHTML}</div>
        <hr style="border: none; border-top: 1px solid #666; margin: 10px 0;">        
        <p style="color:white;"><strong>💀 Falhas (1):</strong> ${falhas}</p>        
        </div>
    `;
    
    // Enviar mensagem no chat
    ChatMessage.create({
        user: game.user.id,
        speaker: ChatMessage.getSpeaker({ actor: this.actor }),
        content: message
    });

  }

  async _setTrackBoxValue(e) {

    e.preventDefault(), e.stopPropagation();

    console.log("TARGET", e.target);
    console.log("TARGET DATASET", e.target.dataset);
    console.log("CURRENT TARGET", e.currentTarget);
    console.log("CURRENT DATASET", e.currentTarget.dataset);

    const t = e.target.dataset.key;
    let s = Number(e.target.dataset.value);
    const r = getProperty(this.actor.data, t);

    if (s === 1 && r === 1) {
      s = 0; // desmarca
    }

    await this.actor.update({ [t]: s });
  }

  async _toggleDrive() {
    await this.actor.update({ "system.drive.used": !this.actor.system.drive.used });
  }
  async _rollAttribute(e) {
    e.preventDefault();
    const t = e.target.dataset.attr;
    await this.actor.rollAttribute(t);
  }
  async _rollSkill(e) {
    e.preventDefault();
    const t = e.target.dataset.skill;
    await this.actor.rollSkill(t);
  }
  async _onItemCreate(e) {
    e.preventDefault();
    const t = e.currentTarget.dataset.type, r = { name: `New ${t.capitalize()}`, type: t, data: {} };
    return await this.actor.createEmbeddedDocuments("Item", [r], { render: !0 }).then((i) => i[0].sheet.render(!0));
  }
}
class _ extends ItemSheet {
  /** @override */
  static get defaultOptions() {
    return mergeObject(super.defaultOptions, {
      classes: ["thewalkingdead", "sheet", "item"],
      height: 600,
      width: 700
    });
  }
  /** @override */
  get template() {
    return `systems/mad-max/templates/item/item-${this.item.data.type}-sheet.hbs`;
  }
  /** @override */
  getData() {
    var s;
    const e = super.getData();
    e.rollData = {};
    let t = ((s = this.object) == null ? void 0 : s.parent) ?? null;
    return t && (e.rollData = t.getRollData()), e.system = e.item.system, e.skills = CONFIG.THEWALKINGDEAD.skills().reduce(
      (r, i) => (r[i] = d("skills", i), r),
      { "": "-" }
    ), e;
  }
}
class L extends _ {
  /** @override */
  static get defaultOptions() {
    return mergeObject(super.defaultOptions, {
      classes: ["thewalkingdead", "sheet", "item", "injury"],
      height: 200,
      width: 550,
      resizable: !1
    });
  }
}
const G = async function() {
  return loadTemplates([
    // Actor partials
    "systems/mad-max/templates/actor/parts/actor-stats.hbs",
    "systems/mad-max/templates/actor/parts/actor-talents.hbs",
    "systems/mad-max/templates/actor/parts/actor-items.hbs",
    "systems/mad-max/templates/actor/parts/actor-bio.hbs",
    // Rolls
    "systems/mad-max/templates/roll/stat.hbs",
    "systems/mad-max/templates/roll/item.hbs",
    // Dialogs
    "systems/mad-max/templates/dialogs/roll.hbs"
  ]);
};
function R() {
  Handlebars.registerHelper("range", function(a, e) {
    let t = [];
    for (let s = a; s <= e; s++)
      t.push(s);
    return t;
  }), Handlebars.registerHelper("loc", function(...a) {
    return a.pop(), game.i18n.localize(`THEWALKINGDEAD.${a.join(".")}`);
  }), Handlebars.registerHelper("ifThen", function(a, e, t) {
    return a ? e : t;
  }), Handlebars.registerHelper("capitalize", function(a) {
    return typeof a == "string" ? a.capitalize() : a;
  }), Handlebars.registerHelper({
    eq: (a, e) => a === e,
    ne: (a, e) => a !== e,
    lt: (a, e) => a < e,
    gt: (a, e) => a > e,
    lte: (a, e) => a <= e,
    gte: (a, e) => a >= e,
    and() {
      return Array.prototype.every.call(arguments, Boolean);
    },
    or() {
      return Array.prototype.slice.call(arguments, 0, -1).some(Boolean);
    },
    isSelected: (a) => a ? "selected" : ""
  });
}
async function P(a, e) {
  if (a.type !== "Item")
    return;
  if (!("data" in a))
    return ui.notifications.warn("You can only create macro buttons for owned Items");
  const t = a.data, s = `game.thewalkingdead.rollItemMacro("${t.name}");`;
  let r = game.macros.find((i) => i.name === t.name && i.command === s);
  return r || (r = await Macro.create({
    name: t.name,
    type: "script",
    img: t.img,
    command: s,
    flags: { "thewalkingdead.itemMacro": !0 }
  })), game.user.assignHotbarMacro(r, e), !1;
}
function F(a) {
  const e = ChatMessage.getSpeaker();
  let t;
  e.token && (t = game.actors.tokens[e.token]), t || (t = game.actors.get(e.actor));
  const s = t ? t.items.find((r) => r.name === a) : null;
  return s ? s.roll() : ui.notifications.warn(
    `Your controlled Actor does not have an item named ${a}`
  );
}
const z = {
  skills: () => Object.keys(game.system.template.Actor.templates.character_base.skills)
};
Hooks.once("init", async function() {
  return game.thewalkingdead = {
    TWDActor: S,
    TWDItem: T,
    rollItemMacro: F
  }, CONFIG.Dice.terms.w = h, CONFIG.Dice.terms.s = m, CONFIG.Actor.documentClass = S, CONFIG.Item.documentClass = T, CONFIG.THEWALKINGDEAD = z, Actors.unregisterSheet("core", ActorSheet), Actors.registerSheet("thewalkingdead", j, { makeDefault: !0 }), Items.unregisterSheet("core", ItemSheet), Items.registerSheet("thewalkingdead", _, {
    types: ["armor", "gear", "weapon", "talent", "mutant"],
    makeDefault: !0
  }), Items.registerSheet("thewalkingdead", L, {
    types: ["injury"],
    makeDefault: !0
  }), G();
});
R();
Hooks.once("ready", async function() {
  Hooks.on("hotbarDrop", (a, e, t) => P(e, t));
});
Hooks.once("diceSoNiceReady", N);
Hooks.on("renderChatMessage", W);
Hooks.on("renderSidebarTab", (a, e, t) => {
  const s = `
<div id="twd-dice-tray">
  <div id='twd-dice-minus'>-</div>
  <input type='number' id='twd-dice-num' value='0' />
  <div id='twd-dice-plus'>+</div>
  <button id='twd-dice-btn'>${d("rolls.roll")}</button>
</div>`;
  e.find("#chat-form").after($(s));
  const r = document.getElementById("twd-dice-num");
  e.on("click", "#twd-dice-btn", async function(l) {
    const n = Number(r.value) || 0;
    n > 0 && await I(n);
  });
  const i = (l) => {
    r.value = (Number(r.value) || 0) + l;
  };
  e.on("click", "#twd-dice-plus", () => i(1)), e.on("click", "#twd-dice-minus", () => i(-1));
});
//# sourceMappingURL=thewalkingdead.js.map