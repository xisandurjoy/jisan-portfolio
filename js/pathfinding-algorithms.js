export const searchMethods = {
  bfs: ["Breadth-first search", "Expands by step count. It finds the fewest moves and treats every traversable cell equally."],
  dijkstra: ["Dijkstra’s algorithm", "Expands by accumulated terrain cost and finds the lowest-cost route."],
  astar: ["A* search", "Adds a Manhattan-distance estimate to accumulated cost. With these grid rules it finds a lowest-cost route."],
};

function neighbors(index, rows, cols) {
  const x = index % cols;
  const y = Math.floor(index / cols);
  const next = [];
  if (y > 0) next.push(index - cols);
  if (x + 1 < cols) next.push(index + 1);
  if (y + 1 < rows) next.push(index + cols);
  if (x > 0) next.push(index - 1);
  return next;
}

export function findPath({ rows, cols, terrain, start, goal }, method) {
  const distance = new Float64Array(rows * cols).fill(Infinity);
  const parent = new Int32Array(rows * cols).fill(-1);
  const visited = [];
  const closed = new Uint8Array(rows * cols);
  const breadthFirst = method === "bfs";
  const estimate = (index) => method === "astar" ?
    Math.abs(index % cols - goal % cols) + Math.abs(Math.floor(index / cols) - Math.floor(goal / cols)) : 0;
  const queue = [{ index: start, cost: 0, priority: estimate(start) }];
  distance[start] = 0;
  let head = 0;

  while (head < queue.length) {
    let current;
    if (breadthFirst) {
      current = queue[head++]; // FIFO queue with constant-time dequeue
    } else {
      // Bounded exhibit grids let us scan the frontier without an extra heap.
      let best = 0;
      for (let i = 1; i < queue.length; i++) if (queue[i].priority < queue[best].priority) best = i;
      current = queue[best];
      queue[best] = queue[queue.length - 1];
      queue.pop();
    }
    const { index, cost } = current;
    if (closed[index] || cost !== distance[index]) continue;
    closed[index] = 1;
    visited.push(index);
    if (index === goal) break;

    for (const next of neighbors(index, rows, cols)) {
      if (!terrain[next] || closed[next]) continue;
      const candidate = cost + (breadthFirst ? 1 : terrain[next]);
      if (candidate >= distance[next]) continue;
      distance[next] = candidate;
      parent[next] = index;
      queue.push({ index: next, cost: candidate, priority: candidate + estimate(next) });
    }
  }

  const path = [];
  if (closed[goal]) {
    for (let at = goal; at !== -1; at = parent[at]) path.push(at);
    path.reverse();
  }
  return { visited, path, cost: path.length ? path.slice(1).reduce((total, cell) => total + terrain[cell], 0) : null };
}

// Odd interior cells are carved by a randomized depth-first backtracker.
// Finally, each endpoint is connected to its nearest carved lattice cell.
export function makeMaze(rows, cols, start, goal, random = Math.random) {
  const terrain = new Uint8Array(rows * cols);
  const stack = [cols + 1];
  terrain[cols + 1] = 1;
  while (stack.length) {
    const current = stack.at(-1);
    const x = current % cols;
    const y = Math.floor(current / cols);
    const candidates = [];
    for (const [dx, dy] of [[0,-2],[2,0],[0,2],[-2,0]]) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx > 0 && nx < cols - 1 && ny > 0 && ny < rows - 1 && !terrain[ny * cols + nx]) candidates.push(ny * cols + nx);
    }
    if (!candidates.length) {
      stack.pop();
      continue;
    }
    const next = candidates[Math.floor(random() * candidates.length)];
    terrain[(current + next) / 2] = terrain[next] = 1;
    stack.push(next);
  }
  for (const index of [start, goal]) {
    let x = index % cols;
    let y = Math.floor(index / cols);
    const targetX = Math.min(cols - 2, x % 2 ? x : x + 1);
    const targetY = Math.min(rows - 2, y % 2 ? y : y + 1);
    terrain[index] = 1;
    while (x !== targetX) {
      x += Math.sign(targetX - x);
      terrain[y * cols + x] = 1;
    }
    while (y !== targetY) {
      y += Math.sign(targetY - y);
      terrain[y * cols + x] = 1;
    }
  }
  return terrain;
}

