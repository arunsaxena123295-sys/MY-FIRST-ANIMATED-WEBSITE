"use client";

import * as React from "react";
import { createPortal } from "react-dom";

export type GarmentKind = "tee" | "knit" | "hoodie" | "shirt" | "jacket" | "coat";

export interface RailGarment {
  id: string;
  /** Accessible name, caption and detail title. */
  name: string;
  description?: string;
  /** Built-in illustration, used when no image is supplied. */
  kind?: GarmentKind;
  /** Fabric colour of the illustration (any CSS colour). */
  color?: string;
  /** Trim colour for ribs, cords and buttons. */
  trim?: string;
  /** Front photo. Best as a transparent cut-out on a 200 × 310 portrait canvas. Front, back and side photos of one piece must share the same canvas and scale, or the piece changes size as it turns. */
  image?: string;
  /** Back photo; the front photo is reused when omitted. */
  backImage?: string;
  /** Side-on photo shown while the piece rests on the rail; omit to show the front photo turned away. */
  sideImage?: string;
  /** Short hang-tag text such as a price or a size. */
  tag?: string;
  /** Short facts listed in the detail view. */
  details?: string[];
}

export interface ClothingRailHeroLabels {
  front: string;
  back: string;
  close: string;
  show: string;
}

export interface ClothingRailHeroProps extends React.ComponentProps<"section"> {
  items: RailGarment[];
  eyebrow?: string;
  heading?: string;
  /** Shown under the rail while nothing is turned to the front. */
  caption?: string;
  /** Call to action rendered under the caption. */
  action?: React.ReactNode;
  /** Turns the pieces to the front one by one until the visitor interacts. */
  autoplay?: boolean;
  /** Milliseconds each piece faces the front during autoplay. */
  interval?: number;
  /** Drawn hanger. Use "none" when your photos already include a hanger with its hook at the top. */
  hanger?: "wood" | "matte" | "none";
  labels?: ClothingRailHeroLabels;
  onOpenChange?: (index: number | null) => void;
  /** Whether to pause autoplay and spring swing when the OS prefers-reduced-motion setting is enabled. */
  respectReducedMotion?: boolean;
}

const VB_W = 200;
const VB_H = 310;
const ASPECT = VB_W / VB_H;
const HOOK_TOP = 4;
const RAIL_R = 4.6;
const REST = -70;
const PERSPECTIVE = 1100;
const GAP = 0.035;
const MAX_H = 400;
const MIN_WIDE_H = 200;
const CAROUSEL_H = 340;
const DEFAULT_LABELS: ClothingRailHeroLabels = { front: "Front", back: "Back", close: "Close", show: "Show" };

type Tone = { d: string; t: number };
type Art = {
  body: string;
  sleeves: string[];
  under?: string;
  hood?: string;
  ribs: string[];
  panels: Tone[];
  seams: string[];
  stitches: string[];
  folds: string[];
  cords?: string[];
  buttons?: number[][];
};

const CREW = "M80,34 C88,45 112,45 120,34";

const ART = {
  tee: {
    front: {
      body: `${CREW} C132,36 146,40 156,45 C160,48 163,52 164,57 C158,72 152,88 152,102 L153,236 C128,241 72,241 47,236 L48,102 C48,88 42,72 36,57 C37,52 40,48 44,45 C54,40 68,36 80,34 Z`,
      sleeves: ["M44,45 C38,47 33,50 31,55 C24,64 17,76 13,92 C18,100 24,106 30,110 C35,106 42,102 48,102 C47,84 45,62 44,45 Z", "M156,45 C162,47 167,50 169,55 C176,64 183,76 187,92 C182,100 176,106 170,110 C165,106 158,102 152,102 C153,84 155,62 156,45 Z"],
      under: "M80,34 C90,30 110,30 120,34 C112,45 88,45 80,34 Z",
      ribs: ["M80,34 C88,45 112,45 120,34 L124,36 C114,50 86,50 76,36 Z"],
      panels: [],
      seams: ["M80,34 C68,36 54,40 44,45", "M120,34 C132,36 146,40 156,45", "M48,102 C47,84 45,62 44,45", "M152,102 C153,84 155,62 156,45"],
      stitches: ["M14,93 C19,101 25,106 30,109", "M186,93 C181,101 175,106 170,109", "M50,229 C74,233 126,233 150,229"],
      folds: ["M40,56 C58,76 76,94 90,120", "M160,56 C142,76 124,94 110,120", "M70,126 C66,164 72,204 66,234", "M131,128 C135,164 129,204 134,234", "M100,112 C98,160 103,204 100,236", "M31,62 C27,74 23,84 21,96", "M169,62 C173,74 177,84 179,96", "M78,50 C88,58 112,58 122,50"],
    },
    back: {
      body: "M80,34 C90,31 110,31 120,34 C132,36 146,40 156,45 C160,48 163,52 164,57 C158,72 152,88 152,102 L153,236 C128,241 72,241 47,236 L48,102 C48,88 42,72 36,57 C37,52 40,48 44,45 C54,40 68,36 80,34 Z",
      sleeves: ["M44,45 C38,47 33,50 31,55 C24,64 17,76 13,92 C18,100 24,106 30,110 C35,106 42,102 48,102 C47,84 45,62 44,45 Z", "M156,45 C162,47 167,50 169,55 C176,64 183,76 187,92 C182,100 176,106 170,110 C165,106 158,102 152,102 C153,84 155,62 156,45 Z"],
      ribs: ["M80,34 C90,31 110,31 120,34 L121,38 C110,35 90,35 79,38 Z"],
      panels: [],
      seams: ["M80,34 C68,36 54,40 44,45", "M120,34 C132,36 146,40 156,45"],
      stitches: ["M14,93 C19,101 25,106 30,109", "M186,93 C181,101 175,106 170,109", "M50,229 C74,233 126,233 150,229"],
      folds: ["M40,56 C60,74 80,88 96,104", "M160,56 C140,74 120,88 104,104", "M72,120 C68,164 74,204 68,234", "M128,122 C132,164 126,204 132,234", "M100,60 C98,150 102,200 100,236", "M31,62 C27,74 23,84 21,96", "M169,62 C173,74 177,84 179,96"],
    },
  },
  knit: {
    front: {
      body: "M80,34 C88,46 112,46 120,34 L158,46 C162,52 163,60 163,70 L163,226 C140,231 60,231 37,226 L37,70 C37,60 38,52 42,46 Z",
      sleeves: ["M42,46 C32,52 27,62 26,76 L20,216 C26,221 36,222 44,219 L47,98 C46,80 45,62 42,46 Z", "M158,46 C168,52 173,62 174,76 L180,216 C174,221 164,222 156,219 L153,98 C154,80 155,62 158,46 Z"],
      under: "M80,34 C90,30 110,30 120,34 C112,46 88,46 80,34 Z",
      ribs: ["M37,211 L163,211 L163,226 C140,231 60,231 37,226 Z", "M21,203 L45,206 L44,219 C36,222 26,221 20,216 Z", "M179,203 L155,206 L156,219 C164,222 174,221 180,216 Z", "M80,34 C88,46 112,46 120,34 L125,37 C115,53 85,53 75,37 Z"],
      panels: [],
      seams: ["M47,98 C46,80 45,62 42,46", "M153,98 C154,80 155,62 158,46"],
      stitches: [],
      folds: ["M66,60 C62,110 70,160 64,210", "M134,62 C138,112 130,162 136,210", "M100,56 C98,110 102,160 100,210", "M33,80 C31,130 33,170 30,204", "M167,80 C169,130 167,170 170,204"],
    },
    back: {
      body: "M80,34 C90,31 110,31 120,34 L158,46 C162,52 163,60 163,70 L163,226 C140,231 60,231 37,226 L37,70 C37,60 38,52 42,46 Z",
      sleeves: ["M42,46 C32,52 27,62 26,76 L20,216 C26,221 36,222 44,219 L47,98 C46,80 45,62 42,46 Z", "M158,46 C168,52 173,62 174,76 L180,216 C174,221 164,222 156,219 L153,98 C154,80 155,62 158,46 Z"],
      ribs: ["M37,211 L163,211 L163,226 C140,231 60,231 37,226 Z", "M21,203 L45,206 L44,219 C36,222 26,221 20,216 Z", "M179,203 L155,206 L156,219 C164,222 174,221 180,216 Z", "M80,34 C90,31 110,31 120,34 L122,39 C110,35 90,35 78,39 Z"],
      panels: [],
      seams: ["M47,98 C46,80 45,62 42,46", "M153,98 C154,80 155,62 158,46"],
      stitches: [],
      folds: ["M68,60 C64,110 70,160 66,210", "M132,62 C136,112 130,162 134,210", "M100,50 C99,110 101,160 100,210"],
    },
  },
  hoodie: {
    front: {
      body: "M80,36 C88,47 112,47 120,36 L160,48 C164,54 165,62 165,72 L165,228 C141,233 59,233 35,228 L35,72 C35,62 36,54 40,48 Z",
      sleeves: ["M40,48 C30,54 25,64 24,80 L18,218 C24,223 35,224 43,221 L46,100 C45,82 43,64 40,48 Z", "M160,48 C170,54 175,64 176,80 L182,218 C176,223 165,224 157,221 L154,100 C155,82 157,64 160,48 Z"],
      hood: "M72,42 C64,28 68,12 86,8 L114,8 C132,12 136,28 128,42 C116,30 84,30 72,42 Z",
      under: "M78,38 C88,31 112,31 122,38 C112,48 88,48 78,38 Z",
      ribs: ["M35,213 L165,213 L165,228 C141,233 59,233 35,228 Z", "M19,205 L45,208 L43,221 C35,224 24,223 18,218 Z", "M181,205 L155,208 L157,221 C165,224 176,223 182,218 Z"],
      panels: [{ d: "M62,148 L138,148 L150,196 L50,196 Z", t: 0.035 }, { d: "M80,36 C76,46 80,56 92,60 L96,55 C88,52 84,45 85,38 Z", t: -0.12 }, { d: "M120,36 C124,46 120,56 108,60 L104,55 C112,52 116,45 115,38 Z", t: -0.12 }],
      seams: ["M62,148 L52,186", "M138,148 L148,186", "M46,100 C45,82 43,64 40,48", "M154,100 C155,82 157,64 160,48"],
      stitches: ["M64,151 L136,151", "M51,193 L149,193"],
      folds: ["M68,64 C64,110 70,140 66,148", "M132,66 C136,110 130,140 134,148", "M100,62 C98,100 102,130 100,148", "M31,84 C29,130 31,170 28,206", "M169,84 C171,130 169,170 172,206", "M76,198 C74,204 76,208 74,212", "M124,198 C126,204 124,208 126,212"],
      cords: ["M92,50 C91,72 89,88 90,104", "M108,50 C109,72 111,88 110,104"],
    },
    back: {
      body: "M80,36 C90,32 110,32 120,36 L160,48 C164,54 165,62 165,72 L165,228 C141,233 59,233 35,228 L35,72 C35,62 36,54 40,48 Z",
      sleeves: ["M40,48 C30,54 25,64 24,80 L18,218 C24,223 35,224 43,221 L46,100 C45,82 43,64 40,48 Z", "M160,48 C170,54 175,64 176,80 L182,218 C176,223 165,224 157,221 L154,100 C155,82 157,64 160,48 Z"],
      ribs: ["M35,213 L165,213 L165,228 C141,233 59,233 35,228 Z", "M19,205 L45,208 L43,221 C35,224 24,223 18,218 Z", "M181,205 L155,208 L157,221 C165,224 176,223 182,218 Z"],
      panels: [{ d: "M76,36 C66,50 64,82 80,110 C88,120 112,120 120,110 C136,82 134,50 124,36 C112,30 88,30 76,36 Z", t: -0.06 }],
      seams: ["M100,32 L100,118", "M46,100 C45,82 43,64 40,48", "M154,100 C155,82 157,64 160,48"],
      stitches: ["M80,108 C90,116 110,116 120,108"],
      folds: ["M70,120 C66,160 72,190 68,212", "M130,120 C134,160 128,190 132,212", "M31,84 C29,130 31,170 28,206", "M169,84 C171,130 169,170 172,206"],
    },
  },
  shirt: {
    front: {
      body: "M80,34 C88,40 112,40 120,34 L160,47 C164,53 165,60 165,70 L163,232 C150,244 124,242 100,238 C76,242 50,244 37,232 L35,70 C35,60 36,53 40,47 Z",
      sleeves: ["M40,47 C30,53 26,63 25,78 L21,204 L45,206 L47,98 C46,80 44,63 40,47 Z", "M160,47 C170,53 174,63 175,78 L179,204 L155,206 L153,98 C154,80 156,63 160,47 Z"],
      under: "M80,34 C90,29 110,29 120,34 L120,39 C110,34 90,34 80,39 Z",
      ribs: [],
      panels: [{ d: "M21,204 L45,206 L45,218 C37,220 28,220 21,217 Z", t: -0.05 }, { d: "M179,204 L155,206 L155,218 C163,220 172,220 179,217 Z", t: -0.05 }, { d: "M96,46 L104,46 L104,238 L96,238 Z", t: -0.03 }, { d: "M55,84 L87,84 L87,118 L71,124 L55,118 Z", t: 0.02 }, { d: "M113,84 L145,84 L145,118 L129,124 L113,118 Z", t: 0.02 }, { d: "M54,81 L88,81 L88,92 L71,96 L54,92 Z", t: -0.06 }, { d: "M112,81 L146,81 L146,92 L129,96 L112,92 Z", t: -0.06 }, { d: "M100,48 L80,34 C78,42 74,52 69,62 L90,64 Z", t: 0.04 }, { d: "M100,48 L120,34 C122,42 126,52 131,62 L110,64 Z", t: 0.04 }],
      seams: ["M96,64 L96,238", "M104,64 L104,238", "M47,98 C46,80 44,63 40,47", "M153,98 C154,80 156,63 160,47"],
      stitches: ["M57,116 L71,121 L85,116", "M115,116 L129,121 L143,116", "M39,230 C54,239 76,238 100,234 C124,238 146,239 161,230"],
      folds: ["M66,128 C62,170 68,200 62,234", "M134,128 C138,170 132,200 138,234", "M31,90 C29,130 31,170 28,200", "M169,90 C171,130 169,170 172,200"],
      buttons: [[100, 72], [100, 102], [100, 132], [100, 162], [100, 192], [100, 222], [71, 92], [129, 92]],
    },
    back: {
      body: "M80,34 C90,30 110,30 120,34 L160,47 C164,53 165,60 165,70 L163,232 C150,244 124,242 100,238 C76,242 50,244 37,232 L35,70 C35,60 36,53 40,47 Z",
      sleeves: ["M40,47 C30,53 26,63 25,78 L21,204 L45,206 L47,98 C46,80 44,63 40,47 Z", "M160,47 C170,53 174,63 175,78 L179,204 L155,206 L153,98 C154,80 156,63 160,47 Z"],
      ribs: [],
      panels: [{ d: "M21,204 L45,206 L45,218 C37,220 28,220 21,217 Z", t: -0.05 }, { d: "M179,204 L155,206 L155,218 C163,220 172,220 179,217 Z", t: -0.05 }, { d: "M80,34 C90,30 110,30 120,34 L122,41 C110,36 90,36 78,41 Z", t: 0.03 }, { d: "M40,47 L80,34 C90,30 110,30 120,34 L160,47 C162,56 163,62 164,68 C130,74 70,74 36,68 C37,62 38,56 40,47 Z", t: 0.025 }],
      seams: ["M36,68 C70,74 130,74 164,68", "M97,72 L97,238", "M103,72 L103,238"],
      stitches: ["M39,230 C54,239 76,238 100,234 C124,238 146,239 161,230"],
      folds: ["M70,90 C66,150 72,200 66,234", "M130,90 C134,150 128,200 134,234", "M31,90 C29,130 31,170 28,200", "M169,90 C171,130 169,170 172,200"],
    },
  },
  jacket: {
    front: {
      body: "M80,34 C88,40 112,40 120,34 L162,48 C166,54 167,61 167,72 L166,230 L34,230 L33,72 C33,61 34,54 38,48 Z",
      sleeves: ["M38,48 C28,54 24,64 23,80 L19,218 C26,222 37,222 44,219 L46,100 C45,82 42,64 38,48 Z", "M162,48 C172,54 176,64 177,80 L181,218 C174,222 163,222 156,219 L154,100 C155,82 158,64 162,48 Z"],
      under: "M80,34 C90,30 110,30 120,34 L122,40 C110,35 90,35 78,40 Z",
      ribs: [],
      panels: [{ d: "M100,58 L106,58 L106,230 L100,230 Z", t: -0.07 }, { d: "M112,86 L142,86 L142,118 L112,118 Z", t: 0.025 }, { d: "M46,152 L88,152 L88,198 L46,198 Z", t: 0.025 }, { d: "M112,152 L154,152 L154,198 L112,198 Z", t: 0.025 }, { d: "M100,58 L80,34 C72,40 64,50 58,64 L90,72 Z", t: -0.04 }, { d: "M100,58 L120,34 C128,40 136,50 142,64 L110,72 Z", t: -0.04 }],
      seams: ["M100,58 L100,230", "M46,100 C45,82 42,64 38,48", "M154,100 C155,82 158,64 162,48"],
      stitches: ["M114,88 L140,88 L140,116 L114,116 Z", "M48,154 L86,154 L86,196 L48,196 Z", "M114,154 L152,154 L152,196 L114,196 Z", "M35,224 L165,224", "M22,208 L44,210", "M178,208 L156,210"],
      folds: ["M70,74 C66,110 72,130 68,150", "M130,122 C134,136 130,146 132,150", "M68,200 C66,212 70,220 66,228", "M30,92 C28,140 30,180 27,214", "M170,92 C172,140 170,180 173,214"],
      buttons: [[106, 84], [106, 118], [106, 152], [106, 186], [106, 218]],
    },
    back: {
      body: "M80,34 C90,30 110,30 120,34 L162,48 C166,54 167,61 167,72 L166,230 L34,230 L33,72 C33,61 34,54 38,48 Z",
      sleeves: ["M38,48 C28,54 24,64 23,80 L19,218 C26,222 37,222 44,219 L46,100 C45,82 42,64 38,48 Z", "M162,48 C172,54 176,64 177,80 L181,218 C174,222 163,222 156,219 L154,100 C155,82 158,64 162,48 Z"],
      ribs: [],
      panels: [{ d: "M80,34 C90,30 110,30 120,34 L126,46 C110,39 90,39 74,46 Z", t: -0.04 }],
      seams: ["M36,76 C70,82 130,82 164,76", "M46,100 C45,82 42,64 38,48", "M154,100 C155,82 158,64 162,48"],
      stitches: ["M35,224 L165,224", "M36,80 C70,86 130,86 164,80"],
      folds: ["M70,90 C66,150 72,196 68,228", "M130,90 C134,150 128,196 132,228", "M30,92 C28,140 30,180 27,214", "M170,92 C172,140 170,180 173,214"],
    },
  },
  coat: {
    front: {
      body: "M80,34 C88,40 112,40 120,34 L164,50 C168,56 169,63 169,74 L174,294 L26,294 L31,74 C31,63 32,56 36,50 Z",
      sleeves: ["M36,50 C26,56 22,66 21,82 L16,240 C23,244 34,244 42,241 L45,104 C44,86 40,66 36,50 Z", "M164,50 C174,56 178,66 179,82 L184,240 C177,244 166,244 158,241 L155,104 C156,86 160,66 164,50 Z"],
      under: "M80,34 C90,28 110,28 120,34 L118,42 C110,37 90,37 82,42 Z",
      ribs: [],
      panels: [{ d: "M100,128 L106,128 L106,294 L100,294 Z", t: -0.06 }, { d: "M100,128 L80,34 C74,44 70,56 66,72 L76,78 L70,90 Z", t: 0.045 }, { d: "M100,128 L120,34 C126,44 130,56 134,72 L124,78 L130,90 Z", t: 0.045 }, { d: "M42,206 L84,206 L84,217 L42,217 Z", t: -0.05 }, { d: "M116,206 L158,206 L158,217 L116,217 Z", t: -0.05 }],
      seams: ["M100,128 L100,294", "M45,104 C44,86 40,66 36,50", "M155,104 C156,86 160,66 164,50", "M42,217 L84,217", "M116,217 L158,217"],
      stitches: ["M28,288 L172,288"],
      folds: ["M60,96 C56,170 64,230 54,292", "M140,96 C144,170 136,230 146,292", "M84,140 C82,200 86,250 82,292", "M28,96 C26,150 28,200 24,236", "M172,96 C174,150 172,200 176,236"],
      buttons: [[112, 146], [112, 180], [112, 214]],
    },
    back: {
      body: "M80,34 C90,30 110,30 120,34 L164,50 C168,56 169,63 169,74 L174,294 L26,294 L31,74 C31,63 32,56 36,50 Z",
      sleeves: ["M36,50 C26,56 22,66 21,82 L16,240 C23,244 34,244 42,241 L45,104 C44,86 40,66 36,50 Z", "M164,50 C174,56 178,66 179,82 L184,240 C177,244 166,244 158,241 L155,104 C156,86 160,66 164,50 Z"],
      ribs: [],
      panels: [{ d: "M80,34 C90,30 110,30 120,34 L124,48 C110,41 90,41 76,48 Z", t: 0.04 }, { d: "M100,232 L106,232 L106,294 L100,294 Z", t: -0.07 }],
      seams: ["M100,44 L100,294", "M45,104 C44,86 40,66 36,50", "M155,104 C156,86 160,66 164,50"],
      stitches: ["M28,288 L172,288"],
      folds: ["M62,96 C58,170 66,230 56,292", "M138,96 C142,170 134,230 144,292", "M28,96 C26,150 28,200 24,236", "M172,96 C174,150 172,200 176,236"],
    },
  },
} as const;

const KINDS = ["tee", "knit", "hoodie", "shirt", "jacket", "coat"] as const;

const SIDE = {
  tee: { hem: 240, long: false, hood: false, width: 0.23 },
  knit: { hem: 232, long: true, hood: false, width: 0.25 },
  hoodie: { hem: 234, long: true, hood: true, width: 0.33 },
  shirt: { hem: 244, long: true, hood: false, width: 0.25 },
  jacket: { hem: 234, long: true, hood: false, width: 0.27 },
  coat: { hem: 296, long: true, hood: false, width: 0.27 },
} as const;

function sideShapes(kind: GarmentKind) {
  const side = SIDE[kind];
  const hem = side.hem;
  const cuff = side.long ? hem - 24 : 104;
  const body = `M86,60 C85,96 88,132 85,168 C83,196 84,${hem - 18} 85,${hem} C92,${hem + 5} 109,${hem + 5} 116,${hem} C117,${hem - 18} 118,196 116,168 C113,132 116,96 114,60 Z`;
  const sleeve = `M84,56 C84,47 90,43 100,43 C110,43 116,47 116,56 C117,${Math.round(cuff * 0.62)} 119,${cuff - 14} 119,${cuff - 2} C119,${cuff + 4} 116,${cuff + 7} 111,${cuff + 7} C100,${cuff + 8} 90,${cuff + 6} 83,${cuff + 2} C80,${cuff - 1} 80,${cuff - 6} 81,${cuff - 10} C83,${cuff - 24} 83,70 84,56 Z`;
  const hood = side.hood ? "M110,46 C128,36 138,54 134,76 C130,90 118,94 113,86 C113,74 112,60 110,46 Z" : null;
  return { body, sleeve, hood, cuff };
}

function artFor(kind: GarmentKind, side: "front" | "back"): Art {
  const entry = ART[kind] as unknown as { front: Art; back: Art };
  return side === "front" ? entry.front : entry.back;
}

function silhouettePaths(art: Art) {
  return [art.body, ...art.sleeves, ...(art.hood ? [art.hood] : [])];
}

const maskCache = new Map<string, string>();
function silhouetteMask(kind: GarmentKind, side: "front" | "back") {
  const key = `${kind}:${side}`;
  const cached = maskCache.get(key);
  if (cached) return cached;
  const paths = silhouettePaths(artFor(kind, side)).map((d) => `<path d='${d}'/>`).join("");
  const url = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${VB_W} ${VB_H}' preserveAspectRatio='xMidYMin meet'>${paths}</svg>`)}")`;
  maskCache.set(key, url);
  return url;
}

function mix(color: string, amount: number) {
  if (amount === 0) return color;
  const keep = Math.round((1 - Math.min(1, Math.abs(amount))) * 1000) / 10;
  return `color-mix(in oklab, ${color} ${keep}%, ${amount > 0 ? "white" : "black"})`;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function lambert(angle: number) {
  const r = (angle * Math.PI) / 180;
  const diffuse = Math.max(0, Math.sin(r) * 0.42 + Math.cos(r) * 0.91);
  return 0.66 + 0.34 * diffuse;
}

function Defs({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute" focusable="false">
      <defs>
        {KINDS.map((kind) =>
          (["front", "back"] as const).map((side) => (
            <clipPath key={`${kind}-${side}`} id={`${uid}-clip-${kind}-${side}`}>
              {silhouettePaths(artFor(kind, side)).map((d) => (
                <path key={d} d={d} />
              ))}
            </clipPath>
          ))
        )}
        <linearGradient id={`${uid}-volume`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="black" stopOpacity="0.34" />
          <stop offset="0.16" stopColor="black" stopOpacity="0.1" />
          <stop offset="0.42" stopColor="white" stopOpacity="0.07" />
          <stop offset="0.58" stopColor="white" stopOpacity="0.04" />
          <stop offset="0.84" stopColor="black" stopOpacity="0.12" />
          <stop offset="1" stopColor="black" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id={`${uid}-drape`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.12" />
          <stop offset="0.35" stopColor="white" stopOpacity="0" />
          <stop offset="0.72" stopColor="black" stopOpacity="0.08" />
          <stop offset="1" stopColor="black" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`${uid}-wood`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#DCB88E" />
          <stop offset="0.48" stopColor="#BA8A54" />
          <stop offset="1" stopColor="#855B32" />
        </linearGradient>
        <linearGradient id={`${uid}-matte`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#52525B" />
          <stop offset="0.5" stopColor="#27272A" />
          <stop offset="1" stopColor="#18181B" />
        </linearGradient>
        <linearGradient id={`${uid}-hook`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#D4D4D8" />
          <stop offset="0.5" stopColor="#71717A" />
          <stop offset="1" stopColor="#3F3F46" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function HangerPaths({ style, uid }: { style: "wood" | "matte"; uid: string }) {
  const fill = style === "wood" ? `url(#${uid}-wood)` : `url(#${uid}-matte)`;
  const stroke = style === "wood" ? "rgba(74, 44, 18, 0.35)" : "rgba(255, 255, 255, 0.12)";
  return (
    <g aria-hidden="true">
      {/* Metal hook wrapping over the rail at y = HOOK_TOP + RAIL_R */}
      <path
        d={`M95,${HOOK_TOP + RAIL_R + 3} C94,${HOOK_TOP + 2} 96,${HOOK_TOP} 100,${HOOK_TOP} C104.5,${HOOK_TOP} 106.5,${HOOK_TOP + 3} 105.5,${HOOK_TOP + RAIL_R * 2} C104.5,${HOOK_TOP + RAIL_R * 2 + 2} 100,${HOOK_TOP + RAIL_R * 2 + 3.5} 100,${HOOK_TOP + 20}`}
        fill="none"
        stroke={`url(#${uid}-hook)`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Hanger shoulders */}
      <path
        d="M97,24 L103,24 L105,28 L156,43 C158,44 159,46 157,48 C155,49 152,49 149,48 L100,34 L51,48 C48,49 45,49 43,48 C41,46 42,44 44,43 L95,28 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="0.75"
        strokeLinejoin="round"
      />
    </g>
  );
}

function GarmentSvg({
  item,
  view,
  hanger,
  uid,
}: {
  item: RailGarment;
  view: "front" | "back" | "side";
  hanger: "wood" | "matte" | "none";
  uid: string;
}) {
  const kind: GarmentKind = item.kind ?? "tee";
  const color = item.color ?? "#D6D1C7";
  const trim = item.trim ?? mix(color, -0.1);

  if (view === "side") {
    const shapes = sideShapes(kind);
    return (
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="h-full w-full overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.16)]" aria-hidden="true">
        {hanger !== "none" && (
          <path
            d={`M96,${HOOK_TOP + RAIL_R + 3} C95,${HOOK_TOP + 2} 97,${HOOK_TOP} 100,${HOOK_TOP} C104,${HOOK_TOP} 105,${HOOK_TOP + 3} 104,${HOOK_TOP + RAIL_R * 2} C103,${HOOK_TOP + RAIL_R * 2 + 2} 100,${HOOK_TOP + RAIL_R * 2 + 3} 100,45`}
            fill="none"
            stroke={`url(#${uid}-hook)`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}
        <path d={shapes.body} fill={mix(color, -0.08)} stroke={mix(color, -0.26)} strokeWidth="0.8" />
        {shapes.hood && <path d={shapes.hood} fill={mix(color, -0.14)} stroke={mix(color, -0.28)} strokeWidth="0.8" />}
        <path d={shapes.sleeve} fill={color} stroke={mix(color, -0.24)} strokeWidth="0.85" />
        <path d={shapes.sleeve} fill={`url(#${uid}-volume)`} opacity="0.55" />
      </svg>
    );
  }

  const art = artFor(kind, view);
  const clip = `url(#${uid}-clip-${kind}-${view})`;

  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="h-full w-full overflow-visible drop-shadow-[0_16px_22px_rgba(0,0,0,0.18)]" aria-hidden="true">
      {hanger !== "none" && <HangerPaths style={hanger} uid={uid} />}
      {art.under && <path d={art.under} fill={mix(color, -0.22)} stroke={mix(color, -0.35)} strokeWidth="0.7" />}
      {art.hood && <path d={art.hood} fill={mix(color, -0.05)} stroke={mix(color, -0.24)} strokeWidth="0.8" />}
      <g clipPath={clip}>
        <path d={art.body} fill={color} />
        {art.sleeves.map((d) => (
          <path key={d} d={d} fill={mix(color, -0.02)} />
        ))}
        {art.panels.map((p, idx) => (
          <path key={idx} d={p.d} fill={mix(color, p.t)} />
        ))}
        {art.ribs.map((d, idx) => (
          <path key={idx} d={d} fill={trim} />
        ))}
        <rect x="0" y="0" width={VB_W} height={VB_H} fill={`url(#${uid}-volume)`} />
        <rect x="0" y="0" width={VB_W} height={VB_H} fill={`url(#${uid}-drape)`} />
        {art.folds.map((d, idx) => (
          <path key={idx} d={d} fill="none" stroke={mix(color, -0.28)} strokeOpacity="0.22" strokeWidth="1.2" strokeLinecap="round" />
        ))}
        {art.seams.map((d, idx) => (
          <path key={idx} d={d} fill="none" stroke={mix(color, -0.3)} strokeOpacity="0.34" strokeWidth="0.85" strokeLinecap="round" />
        ))}
        {art.stitches.map((d, idx) => (
          <path key={idx} d={d} fill="none" stroke={mix(color, 0.2)} strokeOpacity="0.4" strokeWidth="0.8" strokeDasharray="2.2 2" strokeLinecap="round" />
        ))}
        {art.cords?.map((d, idx) => (
          <path key={idx} d={d} fill="none" stroke={item.trim ?? mix(color, 0.35)} strokeWidth="1.7" strokeLinecap="round" />
        ))}
        {art.buttons?.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.1" fill={item.trim ?? mix(color, -0.35)} stroke={mix(color, -0.5)} strokeWidth="0.6" />
        ))}
      </g>
      {silhouettePaths(art).map((d, idx) => (
        <path key={idx} d={d} fill="none" stroke={mix(color, -0.26)} strokeOpacity="0.45" strokeWidth="0.8" />
      ))}
    </svg>
  );
}

function GarmentVisual({
  item,
  side,
  view,
  hanger,
  uid,
  className,
}: {
  item: RailGarment;
  side: "front" | "back";
  view: "front" | "back" | "side";
  hanger: "wood" | "matte" | "none";
  uid: string;
  className?: string;
}) {
  const kind: GarmentKind = item.kind ?? "tee";
  const src =
    view === "side"
      ? item.sideImage ?? item.image
      : side === "back"
        ? item.backImage ?? item.image
        : item.image;

  if (src) {
    const mask = !item.image && kind ? silhouetteMask(kind, side === "back" ? "back" : "front") : undefined;
    return (
      <div className={`relative h-full w-full select-none ${className ?? ""}`} style={mask ? { WebkitMaskImage: mask, maskImage: mask } : undefined}>
        {hanger !== "none" && view !== "side" && (
          <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <HangerPaths style={hanger} uid={uid} />
          </svg>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={view === "side" ? "" : item.name}
          draggable={false}
          decoding="async"
          className="pointer-events-none h-full w-full object-contain object-top drop-shadow-[0_18px_24px_rgba(0,0,0,0.22)]"
        />
      </div>
    );
  }

  return <GarmentSvg item={item} view={view} hanger={hanger} uid={uid} />;
}

const emptySubscribe = () => () => {};
function useIsMounted() {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function subscribeReducedMotion(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function usePrefersReducedMotion() {
  return React.useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}

interface ItemPhysics {
  pos: number;
  vel: number;
  angle: number;
  vAngle: number;
  swing: number;
  vSwing: number;
  lift: number;
}

function buildInitialPositions(count: number) {
  if (count <= 0) return [];
  if (count === 1) return [0.5];
  const pad = Math.min(0.14, Math.max(0.06, 0.5 - (count - 1) * GAP * 0.65));
  const span = 1 - pad * 2;
  return Array.from({ length: count }, (_, i) => pad + (span * i) / (count - 1));
}

function GarmentDetailModal({
  items,
  openIndex,
  hanger,
  labels,
  uid,
  reducedMotion,
  onClose,
  onNavigate,
}: {
  items: RailGarment[];
  openIndex: number;
  hanger: "wood" | "matte" | "none";
  labels: ClothingRailHeroLabels;
  uid: string;
  reducedMotion: boolean;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const item = items[openIndex];
  const [sideState, setSideState] = React.useState<{ index: number; side: "front" | "back" }>({
    index: openIndex,
    side: "front",
  });
  const [tiltState, setTiltState] = React.useState({ index: openIndex, rx: 0, ry: 0 });
  const side = sideState.index === openIndex ? sideState.side : "front";
  const tilt = tiltState.index === openIndex ? tiltState : { rx: 0, ry: 0 };
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowLeft" && items.length > 1) {
        e.preventDefault();
        onNavigate((openIndex - 1 + items.length) % items.length);
        return;
      }
      if (e.key === "ArrowRight" && items.length > 1) {
        e.preventDefault();
        onNavigate((openIndex + 1) % items.length);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [items.length, onClose, onNavigate, openIndex]);

  if (!item) return null;

  const hasSeparateBack = Boolean(item.backImage) || !item.image;

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltState({
      index: openIndex,
      rx: clamp(-ny * 10, -8, 8),
      ry: clamp(nx * 14, -10, 10),
    });
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-md sm:p-6 ${
        reducedMotion ? "" : "animate-in fade-in duration-200"
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-modal-title`}
        aria-describedby={item.description ? `${uid}-modal-desc` : undefined}
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl md:grid-cols-[1.05fr_0.95fr]"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={labels.close}
          className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background/85 px-3 text-xs font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>{labels.close}</span>
          <span aria-hidden="true" className="text-sm leading-none">×</span>
        </button>

        {/* Interactive 3D garment stage */}
        <div
          className="relative flex min-h-[340px] flex-col items-center justify-between bg-muted/40 px-6 pt-8 pb-5 sm:min-h-[420px]"
          onPointerMove={handleStageMove}
          onPointerLeave={() => setTiltState({ index: openIndex, rx: 0, ry: 0 })}
        >
          <div
            className="relative flex h-[280px] w-[180px] items-center justify-center sm:h-[340px] sm:w-[220px]"
            style={{ perspective: `${PERSPECTIVE}px` }}
          >
            <div
              className={`relative h-full w-full ${
                reducedMotion ? "transition-none" : "transition-transform duration-150 ease-out"
              }`}
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div
                className={`relative h-full w-full ${
                  reducedMotion ? "transition-none" : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                }`}
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${side === "back" ? 180 : 0}deg)`,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                >
                  <GarmentVisual item={item} side="front" view="front" hanger={hanger} uid={uid} />
                </div>
                <div
                  className="absolute inset-0"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <GarmentVisual item={item} side="back" view="back" hanger={hanger} uid={uid} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 inline-flex rounded-full border border-border bg-background/90 p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setSideState({ index: openIndex, side: "front" })}
              aria-pressed={side === "front"}
              className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                side === "front" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {labels.front}
            </button>
            <button
              type="button"
              onClick={() => setSideState({ index: openIndex, side: "back" })}
              aria-pressed={side === "back"}
              disabled={!hasSeparateBack}
              className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 ${
                side === "back" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {labels.back}
            </button>
          </div>
        </div>

        {/* Product details */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 pr-16">
              {item.tag && (
                <span className="inline-flex items-center rounded-full border border-border bg-muted/70 px-2.5 py-0.5 text-xs font-medium text-foreground">
                  {item.tag}
                </span>
              )}
              {item.kind && (
                <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.kind}
                </span>
              )}
            </div>

            <h2 id={`${uid}-modal-title`} className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {item.name}
            </h2>

            {item.description && (
              <p id={`${uid}-modal-desc`} className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            )}

            {item.details && item.details.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.details.map((detail) => (
                  <li
                    key={detail}
                    className="rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-xs text-foreground/90"
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
              <span className="text-xs tabular-nums text-muted-foreground">
                {openIndex + 1} / {items.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate((openIndex - 1 + items.length) % items.length)}
                  className="inline-flex h-8 items-center rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((openIndex + 1) % items.length)}
                  className="inline-flex h-8 items-center rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export function ClothingRailHero({
  items,
  eyebrow,
  heading,
  caption,
  action,
  autoplay = true,
  interval = 2800,
  hanger = "wood",
  labels: labelsProp,
  onOpenChange,
  respectReducedMotion = true,
  className,
  ...sectionProps
}: ClothingRailHeroProps) {
  const rawUid = React.useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, "");
  const labels = React.useMemo(() => ({ ...DEFAULT_LABELS, ...labelsProp }), [labelsProp]);

  const mounted = useIsMounted();
  const osReducedMotion = usePrefersReducedMotion();
  const reducedMotion = respectReducedMotion && osReducedMotion;

  const railWrapRef = React.useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = React.useState(1040);

  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null);
  const [focusIndex, setFocusIndex] = React.useState<number | null>(null);
  const [rovingIndex, setRovingIndex] = React.useState(0);
  const [tappedIndex, setTappedIndex] = React.useState<number | null>(null);
  const [dragIndex, setDragIndex] = React.useState<number | null>(null);
  const [autoIndex, setAutoIndex] = React.useState(0);
  const [userInteracted, setUserInteracted] = React.useState(false);
  const [prevAutoplayProp, setPrevAutoplayProp] = React.useState(autoplay);
  if (autoplay !== prevAutoplayProp) {
    setPrevAutoplayProp(autoplay);
    if (autoplay) setUserInteracted(false);
  }
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const hangerSlotRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const stage3dRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const sideFaceRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const frontFaceRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const lastOpenedByRef = React.useRef<number | null>(null);

  const physicsRef = React.useRef<ItemPhysics[]>([]);
  const rafRef = React.useRef<number | null>(null);
  const dragStateRef = React.useRef<{
    index: number;
    startX: number;
    startPos: number;
    lastX: number;
    lastTime: number;
    moved: boolean;
    pointerType: string;
  } | null>(null);

  const isWide = stageWidth >= 640;
  const itemH = isWide
    ? clamp(Math.round(stageWidth * 0.38), MIN_WIDE_H, MAX_H)
    : CAROUSEL_H;
  const itemW = Math.round(itemH * ASPECT);
  const hookPx = (HOOK_TOP / VB_H) * itemH;
  const railRadiusPx = (RAIL_R / VB_H) * itemH;
  const railTopPx = Math.round(hookPx + railRadiusPx);

  const effectiveAutoplay = autoplay && !userInteracted && !reducedMotion && openIndex === null && items.length > 0;
  const turnedIndex =
    openIndex ??
    dragIndex ??
    hoverIndex ??
    focusIndex ??
    tappedIndex ??
    (effectiveAutoplay ? autoIndex % items.length : null);

  const turnedRef = React.useRef<number | null>(turnedIndex);
  const openRef = React.useRef<number | null>(openIndex);
  const wideRef = React.useRef(isWide);
  const reducedRef = React.useRef(reducedMotion);
  const lastBrushXRef = React.useRef<number | null>(null);

  // Measure rail container width
  React.useEffect(() => {
    const el = railWrapRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setStageWidth(w);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Autoplay timer
  React.useEffect(() => {
    if (!effectiveAutoplay || items.length <= 1) return;
    const id = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % items.length);
    }, Math.max(900, interval));
    return () => window.clearInterval(id);
  }, [effectiveAutoplay, interval, items.length]);

  const applyDomTransforms = React.useCallback((count: number) => {
    const state = physicsRef.current;
    const active = turnedRef.current;
    const opened = openRef.current;
    const wide = wideRef.current;

    for (let i = 0; i < count; i++) {
      const p = state[i];
      if (!p) continue;
      const slot = hangerSlotRefs.current[i];
      const stage = stage3dRefs.current[i];
      const sideEl = sideFaceRefs.current[i];
      const frontEl = frontFaceRefs.current[i];

      if (slot && wide) {
        slot.style.left = `${(p.pos * 100).toFixed(3)}%`;
        const z = i === active ? 40 : 20 - (active !== null ? Math.abs(i - active) : 0);
        slot.style.zIndex = String(z);
        slot.style.opacity = opened === i ? "0.18" : "1";
      } else if (slot) {
        slot.style.left = "";
        slot.style.zIndex = i === active ? "20" : "10";
        slot.style.opacity = opened === i ? "0.18" : "1";
      }

      if (stage) {
        stage.style.transform = `translateY(${p.lift.toFixed(2)}px) rotateZ(${p.swing.toFixed(2)}deg)`;
        stage.style.filter = `brightness(${lambert(p.angle).toFixed(3)})`;
      }

      // Rotate & crossfade side view (full profile at REST) into front view (facing 0 deg)
      if (sideEl && frontEl) {
        const sideBlend = clamp((-p.angle - 28) / 34, 0, 1);
        const frontBlend = clamp((p.angle + 62) / 34, 0, 1);
        sideEl.style.opacity = sideBlend.toFixed(3);
        sideEl.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${((p.angle - REST) * 0.75).toFixed(2)}deg)`;
        frontEl.style.opacity = frontBlend.toFixed(3);
        frontEl.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${p.angle.toFixed(2)}deg)`;
      } else if (frontEl) {
        frontEl.style.opacity = "1";
        frontEl.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${p.angle.toFixed(2)}deg)`;
      }
    }
  }, []);

  const ensureSimulation = React.useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const state = physicsRef.current;
      const count = state.length;
      const active = turnedRef.current;
      const opened = openRef.current;
      const draggingIdx = dragStateRef.current?.index ?? null;
      const reduced = reducedRef.current;
      let moving = draggingIdx !== null;

      for (let i = 0; i < count; i++) {
        const p = state[i];
        const isTurned = i === active;
        const targetAngle = isTurned ? 0 : REST;
        const targetLift = opened === i ? -26 : isTurned ? -8 : 0;

        if (reduced) {
          p.angle += (targetAngle - p.angle) * 0.35;
          if (Math.abs(targetAngle - p.angle) < 0.25) p.angle = targetAngle;
          p.vAngle = 0;
          p.swing = 0;
          p.vSwing = 0;
          p.lift += (targetLift - p.lift) * 0.35;
          if (Math.abs(targetLift - p.lift) < 0.25) p.lift = targetLift;
          if (draggingIdx !== i) {
            p.pos += p.vel;
            p.vel *= 0.82;
            if (Math.abs(p.vel) < 0.0001) p.vel = 0;
          }
          if (
            Math.abs(targetAngle - p.angle) > 0.2 ||
            Math.abs(targetLift - p.lift) > 0.2 ||
            Math.abs(p.vel) > 0.0001
          ) {
            moving = true;
          }
        } else {
          const aForce = (targetAngle - p.angle) * 0.14;
          p.vAngle = (p.vAngle + aForce) * 0.78;
          p.angle += p.vAngle;

          p.lift += (targetLift - p.lift) * 0.22;

          if (draggingIdx !== i) {
            p.pos += p.vel;
            p.vel *= 0.88;
            if (Math.abs(p.vel) < 0.00005) p.vel = 0;
          }

          const swingDrive = -p.vel * 280;
          const sForce = -p.swing * 0.14 + swingDrive;
          p.vSwing = (p.vSwing + sForce) * 0.84;
          p.swing = clamp(p.swing + p.vSwing, -14, 14);

          if (
            Math.abs(targetAngle - p.angle) > 0.08 ||
            Math.abs(p.vAngle) > 0.08 ||
            Math.abs(p.swing) > 0.05 ||
            Math.abs(p.vSwing) > 0.05 ||
            Math.abs(p.vel) > 0.0001 ||
            Math.abs(targetLift - p.lift) > 0.05
          ) {
            moving = true;
          }
        }
      }

      // Enforce 1D rack spacing & bounds
      const minX = 0.06;
      const maxX = 0.94;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < count; i++) {
          const lo = minX + i * GAP;
          const hi = maxX - (count - 1 - i) * GAP;
          state[i].pos = clamp(state[i].pos, lo, hi);
        }
        for (let i = 0; i < count - 1; i++) {
          const gap = state[i + 1].pos - state[i].pos;
          if (gap < GAP) {
            const overlap = GAP - gap;
            if (draggingIdx === i) {
              state[i + 1].pos += overlap;
              state[i + 1].vSwing -= overlap * 42;
            } else if (draggingIdx === i + 1) {
              state[i].pos -= overlap;
              state[i].vSwing += overlap * 42;
            } else {
              state[i].pos -= overlap * 0.5;
              state[i + 1].pos += overlap * 0.5;
            }
          }
        }
      }

      applyDomTransforms(count);

      if (moving) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyDomTransforms]);

  const itemsKey = items.map((item) => item.id).join("|");
  const initialPositions = React.useMemo(() => buildInitialPositions(items.length), [items.length]);

  // Reset physics state synchronously when item list changes (start at REST so piece turns in smoothly)
  useIsomorphicLayoutEffect(() => {
    physicsRef.current = initialPositions.map((pos) => ({
      pos,
      vel: 0,
      angle: REST,
      vAngle: 0,
      swing: 0,
      vSwing: 0,
      lift: 0,
    }));
  }, [items.length, itemsKey, initialPositions]);

  // Synchronize refs & DOM transforms before paint so React renders never overwrite 3D animations
  useIsomorphicLayoutEffect(() => {
    turnedRef.current = turnedIndex;
    openRef.current = openIndex;
    wideRef.current = isWide;
    reducedRef.current = reducedMotion;
    applyDomTransforms(items.length);
    ensureSimulation();
  }, [turnedIndex, openIndex, isWide, reducedMotion, items.length, itemW, itemH, applyDomTransforms, ensureSimulation]);

  React.useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const openModal = React.useCallback(
    (index: number) => {
      setUserInteracted(true);
      lastOpenedByRef.current = index;
      setOpenIndex(index);
      onOpenChange?.(index);
    },
    [onOpenChange]
  );

  const closeModal = React.useCallback(() => {
    setOpenIndex(null);
    onOpenChange?.(null);
    const restore = lastOpenedByRef.current;
    if (restore !== null) {
      window.requestAnimationFrame(() => {
        buttonRefs.current[restore]?.focus();
      });
    }
  }, [onOpenChange]);

  const navigateModal = React.useCallback(
    (nextIndex: number) => {
      lastOpenedByRef.current = nextIndex;
      setRovingIndex(nextIndex);
      setOpenIndex(nextIndex);
      onOpenChange?.(nextIndex);
    },
    [onOpenChange]
  );

  const handlePointerDown = (index: number, e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    setUserInteracted(true);
    setRovingIndex(index);

    const state = physicsRef.current[index];
    if (!state) return;

    if (isWide) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    dragStateRef.current = {
      index,
      startX: e.clientX,
      startPos: state.pos,
      lastX: e.clientX,
      lastTime: e.timeStamp,
      moved: false,
      pointerType: e.pointerType,
    };
  };

  const handlePointerMove = (index: number, e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.index !== index || !isWide) return;

    const dx = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      setDragIndex(index);
    }

    if (!drag.moved) return;
    const width = railWrapRef.current?.clientWidth || stageWidth;
    const normDelta = dx / Math.max(width, 280);
    const state = physicsRef.current;
    const count = state.length;
    const minPos = 0.06 + index * GAP;
    const maxPos = 0.94 - (count - 1 - index) * GAP;
    const nextPos = clamp(drag.startPos + normDelta, minPos, maxPos);

    const now = e.timeStamp;
    const dt = Math.max(8, now - drag.lastTime);
    const stepNorm = (e.clientX - drag.lastX) / Math.max(width, 280);
    state[index].vel = clamp((stepNorm / dt) * 16, -0.04, 0.04);
    state[index].pos = nextPos;

    // Push neighbors along the rail
    for (let j = index - 1; j >= 0; j--) {
      if (state[j].pos > state[j + 1].pos - GAP) {
        const push = state[j].pos - (state[j + 1].pos - GAP);
        state[j].pos = state[j + 1].pos - GAP;
        state[j].vSwing += push * 130;
      }
    }
    for (let j = index + 1; j < count; j++) {
      if (state[j].pos < state[j - 1].pos + GAP) {
        const push = state[j - 1].pos + GAP - state[j].pos;
        state[j].pos = state[j - 1].pos + GAP;
        state[j].vSwing -= push * 130;
      }
    }

    drag.lastX = e.clientX;
    drag.lastTime = now;
    ensureSimulation();
  };

  const handlePointerUp = (index: number, e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.index !== index) return;

    if (isWide && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const wasDrag = drag.moved;
    const isTouch = drag.pointerType === "touch";
    dragStateRef.current = null;
    setDragIndex(null);

    if (wasDrag) {
      ensureSimulation();
      return;
    }

    if (isTouch) {
      if (tappedIndex === index) {
        openModal(index);
      } else {
        setTappedIndex(index);
      }
      return;
    }

    openModal(index);
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLButtonElement>) => {
    const count = items.length;
    if (count === 0) return;

    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % count;
    else if (e.key === "ArrowLeft") next = (index - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal(index);
      return;
    }

    if (next !== null) {
      e.preventDefault();
      setUserInteracted(true);
      setRovingIndex(next);
      setFocusIndex(next);
      buttonRefs.current[next]?.focus();
    }
  };

  const handleRailBrush = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isWide || e.pointerType !== "mouse" || dragStateRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;

    const normX = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const state = physicsRef.current;
    let closest: number | null = null;
    let bestDist = 0.085;

    for (let i = 0; i < state.length; i++) {
      const dist = Math.abs(state[i].pos - normX);
      if (dist < bestDist) {
        bestDist = dist;
        closest = i;
      }
    }

    const prevNorm = lastBrushXRef.current;
    lastBrushXRef.current = normX;
    if (prevNorm !== null) {
      const brushVel = clamp((normX - prevNorm) * 45, -1.6, 1.6);
      for (let i = 0; i < state.length; i++) {
        const dist = Math.abs(state[i].pos - normX);
        if (dist < 0.07) {
          state[i].vSwing += brushVel * (1 - dist / 0.07) * 0.45;
        }
      }
      if (Math.abs(brushVel) > 0.02) {
        ensureSimulation();
      }
    }

    if (closest !== null) {
      setUserInteracted(true);
      setHoverIndex((cur) => (cur === closest ? cur : closest));
    } else {
      setHoverIndex((cur) => (cur === null ? cur : null));
    }
  };

  const activeGarment = turnedIndex !== null ? items[turnedIndex] : null;

  return (
    <section
      {...sectionProps}
      className={`relative w-full overflow-hidden py-12 sm:py-16 ${className ?? ""}`}
    >
      <Defs uid={uid} />

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 sm:px-8">
        {(eyebrow || heading) && (
          <header className="mx-auto mb-6 max-w-2xl text-center sm:mb-8">
            {eyebrow && (
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {eyebrow}
              </p>
            )}
            {heading && (
              <h1 className="mt-2.5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {heading}
              </h1>
            )}
          </header>
        )}

        {/* Clothing Rail Stage */}
        <div
          ref={railWrapRef}
          className="relative w-full select-none"
          style={{ height: isWide ? `${itemH + 28}px` : `${CAROUSEL_H + 36}px` }}
          onPointerMove={handleRailBrush}
          onPointerLeave={() => {
            lastBrushXRef.current = null;
            setHoverIndex(null);
          }}
        >
          {/* Horizontal brushed rail bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 left-2 z-10 flex items-center sm:right-6 sm:left-6"
            style={{ top: `${railTopPx}px`, transform: "translateY(-50%)" }}
          >
            <div className="h-3 w-2 rounded-full bg-zinc-400 shadow-xs dark:bg-zinc-600" />
            <div
              className="h-[6px] flex-1 rounded-full shadow-[0_3px_8px_rgba(0,0,0,0.22)]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(244,244,245,0.95) 0%, rgba(161,161,170,0.9) 45%, rgba(63,63,70,0.95) 100%)",
              }}
            />
            <div className="h-3 w-2 rounded-full bg-zinc-400 shadow-xs dark:bg-zinc-600" />
          </div>

          {/* Floor ambient shadow beneath rack */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 bottom-2 left-10 h-6 rounded-full bg-foreground/[0.06] blur-xl dark:bg-black/40"
          />

          {/* Garments */}
          <div
            role="list"
            aria-label={heading ?? "Clothing rail"}
            className={
              isWide
                ? "relative h-full w-full"
                : "flex h-full w-full snap-x snap-mandatory items-start gap-2 overflow-x-auto px-8 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            }
          >
            {items.map((item, i) => {
              const hasSide = Boolean(item.sideImage) || !item.image;
              const initLeft = `${((initialPositions[i] ?? 0.5) * 100).toFixed(3)}%`;
              return (
                <div
                  key={item.id}
                  role="listitem"
                  ref={(el) => {
                    hangerSlotRefs.current[i] = el;
                  }}
                  className={
                    isWide
                      ? "pointer-events-none absolute top-0 left-[var(--init-left)] -translate-x-1/2 touch-none transition-opacity duration-200"
                      : "relative shrink-0 snap-center"
                  }
                  style={
                    {
                      width: `${itemW}px`,
                      height: `${itemH}px`,
                      "--init-left": initLeft,
                    } as React.CSSProperties
                  }
                >
                  <button
                    ref={(el) => {
                      buttonRefs.current[i] = el;
                    }}
                    type="button"
                    tabIndex={rovingIndex === i ? 0 : -1}
                    aria-label={`${labels.show}: ${item.name}${item.tag ? ` (${item.tag})` : ""}`}
                    onPointerDown={(e) => handlePointerDown(i, e)}
                    onPointerMove={(e) => handlePointerMove(i, e)}
                    onPointerUp={(e) => handlePointerUp(i, e)}
                    onPointerCancel={() => {
                      dragStateRef.current = null;
                      setDragIndex(null);
                    }}
                    onFocus={() => {
                      setRovingIndex(i);
                      setFocusIndex(i);
                    }}
                    onBlur={() => {
                      setFocusIndex((cur) => (cur === i ? null : cur));
                    }}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className={`pointer-events-auto group relative mx-auto block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      isWide
                        ? turnedIndex === i
                          ? "w-[74%]"
                          : "w-[36%] min-w-[44px]"
                        : "w-full"
                    } ${dragIndex === i ? "cursor-grabbing" : "cursor-grab"}`}
                  >
                    <div
                      ref={(el) => {
                        stage3dRefs.current[i] = el;
                      }}
                      className="pointer-events-none relative left-1/2 h-full will-change-transform"
                      style={{
                        width: `${itemW}px`,
                        marginLeft: `-${itemW / 2}px`,
                        transformOrigin: `50% ${railTopPx}px`,
                      }}
                    >
                      {hasSide ? (
                        <>
                          <div
                            ref={(el) => {
                              sideFaceRefs.current[i] = el;
                            }}
                            className="pointer-events-none absolute inset-0 will-change-transform"
                            style={{ transformOrigin: `50% ${railTopPx}px` }}
                          >
                            <GarmentVisual item={item} side="front" view="side" hanger={hanger} uid={uid} />
                          </div>
                          <div
                            ref={(el) => {
                              frontFaceRefs.current[i] = el;
                            }}
                            className="pointer-events-none absolute inset-0 will-change-transform"
                            style={{ transformOrigin: `50% ${railTopPx}px` }}
                          >
                            <GarmentVisual item={item} side="front" view="front" hanger={hanger} uid={uid} />
                          </div>
                        </>
                      ) : (
                        <div
                          ref={(el) => {
                            frontFaceRefs.current[i] = el;
                          }}
                          className="pointer-events-none absolute inset-0 will-change-transform"
                          style={{ transformOrigin: `50% ${railTopPx}px` }}
                        >
                          <GarmentVisual item={item} side="front" view="front" hanger={hanger} uid={uid} />
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active piece caption or default prompt */}
        <div className="mt-3 flex min-h-14 flex-col items-center justify-center text-center">
          {activeGarment ? (
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="font-medium text-foreground">{activeGarment.name}</span>
              {activeGarment.tag && (
                <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
                  {activeGarment.tag}
                </span>
              )}
            </div>
          ) : (
            caption && <p className="max-w-lg text-sm text-muted-foreground">{caption}</p>
          )}

          {action && <div className="mt-5">{action}</div>}
        </div>
      </div>

      {mounted && openIndex !== null && (
        <GarmentDetailModal
          items={items}
          openIndex={openIndex}
          hanger={hanger}
          labels={labels}
          uid={uid}
          reducedMotion={reducedMotion}
          onClose={closeModal}
          onNavigate={navigateModal}
        />
      )}
    </section>
  );
}

export default ClothingRailHero;
