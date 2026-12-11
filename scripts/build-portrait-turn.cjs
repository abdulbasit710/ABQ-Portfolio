// Build the hero's local WebP turn sequence from a transparent three-pose strip.
// Usage: node scripts/build-portrait-turn.cjs path/to/strip.png
const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

const size = 724;
const lastFrame = 48;
const destination = path.join(__dirname, "../public/portrait-turn");
// Corresponding landmarks in the illustrated left, front, and right poses.
// Eye corners and pupils have separate positions so they stay sharp between poses.
const rows = [
  [303,21,340,20,345,20], [188,65,235,68,217,76], [445,61,467,56,479,53],
  [160,125,186,159,166,166], [502,123,505,122,541,124],
  [188,169,237,160,335,161], [269,138,359,147,414,140], [352,146,465,153,508,143],
  [174,211,224,211,309,206], [372,215,486,209,535,210],
  [161,244,253,245,403,232], [170,246,274,235,430,224], [190,254,345,253,502,244],
  [210,250,383,251,526,243], [276,234,440,234,540,237], [312,245,469,246,549,244],
  [161,274,273,272,423,258], [180,275,305,270,466,260], [192,278,335,275,485,267],
  [238,273,394,275,518,267], [257,268,424,270,534,270], [294,269,454,272,550,269],
  [164,285,305,280,465,270], [256,277,423,280,536,277],
  [168,296,343,303,493,300], [160,328,338,333,496,330],
  [177,333,367,328,558,324], [193,344,349,343,513,339],
  [217,344,386,343,535,338], [229,341,402,336,551,336],
  [171,350,358,352,549,347], [183,363,356,362,526,356],
  [168,381,300,392,460,387], [178,385,323,386,481,379],
  [193,388,366,390,517,384], [234,388,406,387,534,379], [259,390,427,390,545,380],
  [196,404,365,404,519,401], [186,417,365,419,518,414],
  [178,448,299,448,434,445], [197,473,331,474,465,472],
  [220,481,361,480,496,476], [261,475,401,473,527,470],
  [288,453,431,447,536,446], [326,441,464,425,539,418],
  [170,365,232,365,306,356], [189,416,245,410,341,418],
  [401,372,484,366,543,357], [384,415,479,412,537,395],
  [163,239,207,255,239,240], [159,278,190,278,224,268],
  [163,311,194,319,230,311], [163,347,210,355,251,340],
  [167,359,232,365,289,359],
  [456,244,509,256,545,247], [483,269,524,277,550,263],
  [474,319,521,320,544,290], [451,353,509,354,548,329],
  [416,365,485,367,543,346],
  [160,179,206,223,185,241], [533,195,533,176,543,131],
  [468,398,487,386,525,405], [167,349,233,385,240,396],
  [245,482,246,464,246,462], [471,462,470,462,470,475],
  [259,544,252,547,247,544], [476,543,471,540,466,546],
  [194,550,180,554,177,554], [549,550,548,550,541,550],
  [169,638,157,641,153,642], [564,643,562,644,558,644],
  [365,698,358,698,358,698],
];
for (const [x, y] of [[0,0],[362,0],[724,0],[0,181],[724,181],[0,362],[724,362],[0,543],[724,543],[0,724],[362,724],[724,724]]) {
  rows.push([x,y,x,y,x,y]);
}
const poses = [0,1,2].map(index => rows.map(row => row.slice(index*2, index*2+2)));
// Map each output pixel back into exactly one clean pose. A smooth inverse
// displacement field rotates the face between these three photographed angles.
// One source per frame keeps profiles and eye outlines opaque during the turn.
function turnFrame(source, from, to, fraction) {
  const stride = 6;
  const columns = Math.ceil(size / stride) + 1;
  const field = new Float32Array(columns * columns * 2);
  const points = from.map(([sx, sy], i) => {
    const dx = (to[i][0] - sx) * fraction;
    const dy = (to[i][1] - sy) * fraction;
    return [sx + dx, sy + dy, -dx, -dy];
  });
  for (let row = 0; row < columns; row++) {
    for (let col = 0; col < columns; col++) {
      let total = 0, dx = 0, dy = 0;
      for (const [px, py, mx, my] of points) {
        const distance = (col * stride - px) ** 2 + (row * stride - py) ** 2;
        const weight = 1 / ((distance + 1050) ** 2);
        total += weight;
        dx += weight * mx;
        dy += weight * my;
      }
      const index = (row * columns + col) * 2;
      field[index] = dx / total;
      field[index + 1] = dy / total;
    }
  }
  const output = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    const row = Math.floor(y / stride);
    const fy = y / stride - row;
    for (let x = 0; x < size; x++) {
      const col = Math.floor(x / stride);
      const fx = x / stride - col;
      const index = (row * columns + col) * 2;
      const sampleField = axis => {
        const p = index + axis;
        const q = p + columns * 2;
        return (1 - fy) * ((1 - fx) * field[p] + fx * field[p + 2])
          + fy * ((1 - fx) * field[q] + fx * field[q + 2]);
      };
      const sx = Math.min(size - 1, Math.max(0, x + sampleField(0)));
      const sy = Math.min(size - 1, Math.max(0, y + sampleField(1)));
      const ix = Math.floor(sx), iy = Math.floor(sy);
      const u = sx - ix, v = sy - iy;
      const off = (y * size + x) * 4;
      const a = (iy * size + ix) * 4;
      const b = Math.min(size - 1, ix + 1) * 4 + iy * size * 4;
      const c = (Math.min(size - 1, iy + 1) * size + ix) * 4;
      const d = c + b - a;
      for (let channel = 0; channel < 4; channel++) {
        output[off + channel] = Math.round(
          (1 - v) * ((1 - u) * source[a + channel] + u * source[b + channel])
          + v * ((1 - u) * source[c + channel] + u * source[d + channel])
        );
      }
    }
  }
  return output;
}

async function main() {
  const file=process.argv[2];
  if (!file) throw new Error("Supply the 2172 × 724 three-angle portrait strip.");
  const images = await Promise.all(poses.map((_,i)=>sharp(file).extract({left:i*size,top:0,width:size,height:size}).ensureAlpha().raw().toBuffer()));
  await fs.mkdir(destination,{recursive:true});
  for (let i = 0; i <= lastFrame; i++) {
    const progress = i * 2 / lastFrame;
    const nearest = Math.round(progress);
    const other = progress < nearest ? nearest - 1 : nearest + 1;
    const distance = Math.abs(progress - nearest);
    const pixels = distance === 0 ? images[nearest]
      : turnFrame(images[nearest], poses[nearest], poses[other], distance * .38);
    await sharp(pixels,{raw:{width:size,height:size,channels:4}}).webp({quality:90,alphaQuality:97,effort:4})
      .toFile(path.join(destination,String(i).padStart(2,"0")+".webp"));
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
