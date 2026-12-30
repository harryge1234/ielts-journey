// W3C standard mapping; unmapped devices are left to keyboard controls.
export function stick(x = 0, y = 0, deadzone = .18) {
  // Ignore malformed samples instead of allowing NaN to reach movement/camera math.
  x = Number.isFinite(x) ? Math.max(-1, Math.min(1, x)) : 0;
  y = Number.isFinite(y) ? Math.max(-1, Math.min(1, y)) : 0;
  deadzone = Number.isFinite(deadzone) ? Math.max(0, Math.min(.95, deadzone)) : .18;
  const length = Math.hypot(x, y);
  if (length <= deadzone) return { x: 0, y: 0 };
  const strength = Math.min(1, (length - deadzone) / (1 - deadzone));
  return { x: x / length * strength, y: y / length * strength };
}
export class GamepadInput {
  constructor(read = () => navigator.getGamepads?.() ?? []) {
    this.read = read; this.previous = new Map(); this.index = null; this.pad = null; this.hadPad = false;
  }
  poll(enabled = true) {
    let pads;
    try { pads = Array.from(this.read()).filter(p => p && p.connected !== false); }
    catch { pads = []; }
    const compatible = pads.filter(p => p.mapping === 'standard');
    const used = p => p.buttons.some(b => b.pressed || b.value > .5) || p.axes.some(a => Math.abs(a) > .22);
    const pad = compatible.find(p => p.index === this.index) ?? compatible.find(used) ?? compatible[0];
    const sameDevice = p => p.index === this.pad?.index && p.id === this.pad?.id;
    const disconnected = this.pad !== null && !compatible.some(sameDevice);
    // A held reconnect button must not immediately resume, dodge or spend a potion.
    const changedDevice = !!pad && this.hadPad && !sameDevice(pad);
    this.pad = pad ?? null; this.index = pad?.index ?? null;
    if (pad) this.hadPad = true;
    const state = { pad: this.pad, unsupported: !pad && pads.length > 0, disconnected, move: {x:0,y:0}, look: {x:0,y:0}, pressed: [], active: false };
    for (const p of compatible) {
      const buttons = p.buttons.map(b => b.pressed || b.value > .5);
      const previous = this.previous.get(p.index) ?? [];
      if (p === pad && enabled) {
        state.move = stick(p.axes[0], p.axes[1]);
        state.look = stick(p.axes[2], p.axes[3], .22);
        // Keep full camera speed at the rim, with finer adjustment near the centre.
        const lookScale = .45 + .55 * Math.hypot(state.look.x, state.look.y);
        state.look.x *= lookScale; state.look.y *= lookScale;
        state.pressed = changedDevice ? [] : buttons.flatMap((down, i) => down && !previous[i] ? [i] : []);
        state.active = state.pressed.length > 0 || Math.hypot(state.move.x,state.move.y,state.look.x,state.look.y) > .05;
      }
      this.previous.set(p.index, buttons);
    }
    for (const index of this.previous.keys()) if (!compatible.some(p => p.index === index)) this.previous.delete(index);
    return state;
  }
}

