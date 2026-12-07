// Hand-drawn diagrams with rough.js, rendered to SVG paths at build time.
//
// rough.js's generator needs no DOM, so diagrams cost the reader no
// JavaScript. Every shape gets a fixed seed, so a diagram looks the same on
// every build. Strokes are tagged by role (line, fill, accent) and colored
// with CSS, which lets them follow the site's light and dark themes.
import rough from 'roughjs';

// Sentinel colors: rough.js copies these onto each path, and `classify`
// turns them back into CSS classes.
const LINE = '#010101';
const FILL = '#020202';
const ACCENT = '#030303';
const ACCENT_FILL = '#040404';

const CLASS: Record<string, string> = {
	[LINE]: 'rk-line',
	[FILL]: 'rk-fill',
	[ACCENT]: 'rk-accent',
	[ACCENT_FILL]: 'rk-accent-fill',
};

export type Stroke = { d: string; cls: string; width: number };

type Tone = 'line' | 'accent';

interface ShapeOptions {
	tone?: Tone;
	fill?: boolean;
	dashed?: boolean;
	/** Fixed seed, so the same shape can be drawn identically twice. */
	seed?: number;
	hachureAngle?: number;
}

export class Sketch {
	private gen = rough.generator();
	private count = 0;
	readonly strokes: Stroke[] = [];

	constructor(private seed: number) {}

	private options(o: ShapeOptions) {
		const accent = o.tone === 'accent';
		return {
			seed: o.seed ?? this.seed + ++this.count * 13,
			roughness: 1.15,
			bowing: 0.9,
			stroke: accent ? ACCENT : LINE,
			strokeWidth: 1.5,
			...(o.fill
				? {
						fill: accent ? ACCENT_FILL : FILL,
						fillStyle: 'hachure',
						hachureGap: 6,
						hachureAngle: o.hachureAngle ?? -41,
						fillWeight: 0.8,
					}
				: {}),
		};
	}

	private add(drawable: ReturnType<typeof this.gen.line>, dashed = false) {
		for (const path of this.gen.toPaths(drawable)) {
			const cls = CLASS[path.stroke] ?? 'rk-line';
			this.strokes.push({
				// rough.js emits ~15 significant digits; a tenth of a unit is
				// invisible at these sizes and cuts the markup by about 70%.
				d: path.d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10)),
				cls: dashed && !cls.endsWith('fill') ? `${cls} rk-dash` : cls,
				width: path.strokeWidth,
			});
		}
	}

	rect(x: number, y: number, w: number, h: number, o: ShapeOptions = {}) {
		this.add(this.gen.rectangle(x, y, w, h, this.options(o)), o.dashed);
	}

	line(x1: number, y1: number, x2: number, y2: number, o: ShapeOptions = {}) {
		this.add(this.gen.line(x1, y1, x2, y2, this.options(o)), o.dashed);
	}

	/** A line with an open arrowhead at (x2, y2). */
	arrow(x1: number, y1: number, x2: number, y2: number, o: ShapeOptions = {}) {
		this.line(x1, y1, x2, y2, o);
		const angle = Math.atan2(y2 - y1, x2 - x1);
		const size = 11;
		for (const side of [-1, 1]) {
			const a = angle + Math.PI - side * 0.45;
			this.line(x2, y2, x2 + size * Math.cos(a), y2 + size * Math.sin(a), { ...o, dashed: false });
		}
	}
}
