const ROWS = 17;
const COLS = 19;
const TUNNEL_ROWS = [5, 13];

function inGrid(r, c) {
  return r >= 0 && r < ROWS && c >= 0 && c < COLS;
}

function buildMaze() {
  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(true));

  const vertexRows = [];
  const vertexCols = [];
  for (let r = 1; r < ROWS; r += 2) vertexRows.push(r);
  for (let c = 1; c < COLS; c += 2) vertexCols.push(c);

  const visited = new Set();

  function carve(r, c) {
    visited.add(`${r},${c}`);
    grid[r][c] = false;
    // mirror
    const mc = COLS - 1 - c;
    if (mc !== c) grid[r][mc] = false;
    const dirs = [
      [0, 2],
      [0, -2],
      [2, 0],
      [-2, 0],
    ].sort(() => Math.random() - 0.5);

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (!inGrid(nr, nc)) continue;
      if (visited.has(`${nr},${nc}`)) continue;

      // Carve corridor between (r,c) and (nr,nc)
      grid[r + dr / 2][c + dc / 2] = false;
      grid[nr][nc] = false;

      // Mirror
      const mc = COLS - 1 - c;
      const mnc = COLS - 1 - nc;
      const mr = r;
      const mnr = nr;
      if (!(mc === c && mnc === nc)) {
        grid[mr + dr / 2][mc + (dc === 0 ? 0 : dc > 0 ? -1 : 1)] = false;
        grid[mnr][mnc] = false;
      }

      carve(nr, nc);
    }
  }

  carve(1, 1);

  // Add a small central chamber
  for (let r = 7; r <= 9; r++) {
    for (let c = 7; c <= 11; c++) {
      grid[r][c] = false;
    }
  }

  // Add side tunnels
  for (const r of TUNNEL_ROWS) {
    grid[r][0] = false;
    grid[r][COLS - 1] = false;
  }

  return grid;
}

function print(grid) {
  return grid.map((row) => row.map((w) => (w ? "#" : ".")).join("")).join("\n");
}

function isOpen(grid, r, c) {
  if (TUNNEL_ROWS.includes(r)) {
    if (c === -1) return !grid[r][COLS - 1];
    if (c === COLS) return !grid[r][0];
  }
  return inGrid(r, c) && !grid[r][c];
}

function reachable(grid) {
  const start = [1, 1];
  const seen = new Set([`${start[0]},${start[1]}`]);
  const q = [start];
  while (q.length) {
    const [r, c] = q.shift();
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (isOpen(grid, nr, nc) && !seen.has(`${nr},${nc}`)) {
        seen.add(`${nr},${nc}`);
        q.push([nr, nc]);
      }
    }
  }
  let open = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (!grid[r][c]) open++;
    }
  }
  for (const r of TUNNEL_ROWS) {
    if (isOpen(grid, r, -1)) open++;
  }
  return { open, reachable: seen.size, all: open === seen.size };
}

const grid = buildMaze();
console.log(print(grid));
console.log("\n", reachable(grid));
