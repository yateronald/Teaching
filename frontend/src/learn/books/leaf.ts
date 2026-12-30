// One leaf of paper that turns. It is cut into narrow upright strips, each one
// hinged on the strip before it: turned a little more each, they bend the page
// like paper. The strips show copies of the two pages; the real pages, with
// their exercises, never move.

/** The outer edge of the page leaves first and arrives first: how far ahead it is. */
const LEAD = 0.26;
const ease = (x: number) => 0.5 - Math.cos(Math.PI * Math.min(1, Math.max(0, x))) / 2;
/** The angle of the page, in degrees, at `u` (0 the spine, 1 the outer edge) when it has done `t` of its way. */
const angle = (t: number, u: number) => 180 * ease(t * (1 + LEAD) - LEAD * (1 - u));

interface LeafOptions {
  host: HTMLElement;
  w: number;
  h: number;
  strips: number;
  front: HTMLElement | null;
  back: HTMLElement | null;
  /** The pages under it, which take its shadow. */
  under: { left: HTMLElement | null; right: HTMLElement | null };
}

export class Leaf {
  private readonly el = document.createElement('div');
  private readonly strips: HTMLElement[] = [];
  private readonly shades: [HTMLElement, HTMLElement][] = [];
  private readonly o: LeafOptions;

  constructor(o: LeafOptions) {
    this.o = o;
    this.el.className = 'bk-leaf';
    this.el.setAttribute('aria-hidden', 'true');
    this.el.inert = true;
    const sw = o.w / o.strips;
    let parent: HTMLElement = this.el;
    for (let i = 0; i < o.strips; i++) {
      const strip = document.createElement('div');
      strip.className = 'bk-strip';
      strip.style.width = `${sw}px`;
      // Half a pixel over its neighbour, so no line of light shows between two strips.
      const over = i === o.strips - 1 ? 0 : 0.7;
      const shades = [
        this.face('is-front', o.front, sw + over, -i * sw),
        this.face('is-back', o.back, sw + over, -(o.w - (i + 1) * sw) + over),
      ] as [HTMLElement, HTMLElement];
      strip.append(shades[0].parentElement!, shades[1].parentElement!);
      parent.append(strip);
      parent = strip;
      this.strips.push(strip);
      this.shades.push(shades);
    }
    this.el.style.width = `${o.w}px`;
    this.el.style.height = `${o.h}px`;
    this.set(0);
    o.host.append(this.el);
  }

  private face(side: string, page: HTMLElement | null, width: number, left: number) {
    const face = document.createElement('div');
    face.className = `bk-strip-face ${side}`;
    face.style.width = `${width}px`;
    if (page) {
      const copy = page.cloneNode(true) as HTMLElement;
      copy.classList.remove('is-off');
      copy.inert = true;
      copy.style.left = `${left}px`;
      copy.style.width = `${this.o.w}px`;
      copy.style.height = `${this.o.h}px`;
      face.append(copy);
    }
    const shade = document.createElement('i');
    shade.className = 'bk-strip-shade';
    face.append(shade);
    return shade;
  }

  /** 0: on the right, not turned yet. 1: on the left, turned. `z`: its height in the pile when several turn together. */
  set(t: number, z = 1) {
    this.el.style.transform = `translateZ(${z}px)`;
    const { strips, w } = this.o;
    const sw = w / strips;
    let before = 0;
    let x = 0;
    this.strips.forEach((strip, i) => {
      const a = angle(t, (i + 0.5) / strips);
      strip.style.transform = `translateX(${i ? sw : 0}px) rotateY(${before - a}deg)`;
      x += Math.cos((a * Math.PI) / 180) * sw;
      before = a;
      const tilt = Math.sin((a * Math.PI) / 180);
      const [front, back] = this.shades[i];
      front.style.opacity = String(0.34 * tilt);
      back.style.opacity = String(0.06 + 0.3 * tilt);
    });
    const lift = Math.sin(Math.PI * Math.min(1, Math.max(0, t)));
    this.shadow(this.o.under.right, x > 0 ? x / w : 0, lift);
    this.shadow(this.o.under.left, x < 0 ? -x / w : 0, lift);
  }

  /** The shadow of the leaf on the page below, as wide as the leaf is over it. */
  private shadow(el: HTMLElement | null, reach: number, lift: number) {
    if (!el) return;
    el.style.opacity = String(Math.min(1, lift * 1.1));
    el.style.setProperty('--reach', `${Math.round(Math.min(1, reach + 0.22 * lift) * 100)}%`);
  }

  destroy() {
    this.el.remove();
    for (const el of [this.o.under.left, this.o.under.right]) if (el) el.style.opacity = '0';
  }
}
