export const sortMethods = {
  bubble: ["Bubble Sort", "O(n) / O(n²) / O(n²)", "O(1)", "Swap adjacent out-of-order values. A pass with no swaps ends the search.", bubble],
  selection: ["Selection Sort", "O(n²) / O(n²) / O(n²)", "O(1)", "Find the minimum of the unsorted suffix and move it into the next slot.", selection],
  insertion: ["Insertion Sort", "O(n) / O(n²) / O(n²)", "O(1)", "Shift larger values right to insert each value into a sorted prefix.", insertion],
  merge: ["Merge Sort", "O(n log n) / O(n log n) / O(n log n)", "O(n)", "Merge sorted runs of increasing size using temporary storage.", merge],
  quick: ["Quick Sort", "O(n log n) / O(n log n) / O(n²)", "O(log n)", "Partition around a pivot. Process the smaller partition first to bound the pending stack.", quick],
};

const compare = (a, b) => ({ type: "compare", a, b });
const swap = (a, b) => ({ type: "swap", a, b });
const write = (a, value) => ({ type: "write", a, value });

function* bubble(values) {
  for (let end = values.length - 1; end > 0; end--) {
    let moved = false;
    for (let i = 0; i < end; i++) {
      yield compare(i, i + 1);
      if (values[i] > values[i + 1]) {
        [values[i], values[i + 1]] = [values[i + 1], values[i]];
        yield swap(i, i + 1);
        moved = true;
      }
    }
    if (!moved) return;
  }
}

function* selection(values) {
  for (let i = 0; i < values.length - 1; i++) {
    let smallest = i;
    for (let j = i + 1; j < values.length; j++) {
      yield compare(smallest, j);
      if (values[j] < values[smallest]) smallest = j;
    }
    if (smallest !== i) {
      [values[i], values[smallest]] = [values[smallest], values[i]];
      yield swap(i, smallest);
    }
  }
}

function* insertion(values) {
  for (let i = 1; i < values.length; i++) {
    const held = values[i];
    let position = i;
    while (position > 0) {
      yield compare(position - 1, position);
      if (values[position - 1] <= held) break;
      values[position] = values[position - 1];
      yield write(position, values[position]);
      position--;
    }
    if (position !== i) {
      values[position] = held;
      yield write(position, held);
    }
  }
}

function* merge(values) {
  const scratch = new Array(values.length);
  for (let width = 1; width < values.length; width *= 2) {
    for (let start = 0; start + width < values.length; start += width * 2) {
      const middle = start + width;
      const end = Math.min(start + width * 2, values.length);
      for (let i = start; i < end; i++) scratch[i] = values[i];
      let left = start;
      let right = middle;
      for (let position = start; position < end; position++) {
        if (left < middle && right < end) yield compare(left, right);
        const takeLeft = right === end || (left < middle && scratch[left] <= scratch[right]);
        values[position] = scratch[takeLeft ? left++ : right++];
        yield write(position, values[position]);
      }
    }
  }
}

function* quick(values) {
  if (values.length < 2) return;
  const pending = [[0, values.length - 1]];
  while (pending.length) {
    let [low, high] = pending.pop();
    while (low < high) {
      const middle = Math.floor((low + high) / 2);
      [values[middle], values[high]] = [values[high], values[middle]];
      yield swap(middle, high);
      const pivot = values[high];
      let boundary = low;
      for (let i = low; i < high; i++) {
        yield compare(i, high);
        if (values[i] >= pivot) continue;
        if (i !== boundary) {
          [values[i], values[boundary]] = [values[boundary], values[i]];
          yield swap(i, boundary);
        }
        boundary++;
      }
      if (boundary !== high) {
        [values[boundary], values[high]] = [values[high], values[boundary]];
        yield swap(boundary, high);
      }
      if (boundary - low < high - boundary) {
        if (boundary + 1 < high) pending.push([boundary + 1, high]);
        high = boundary - 1;
      } else {
        if (low < boundary - 1) pending.push([low, boundary - 1]);
        low = boundary + 1;
      }
    }
  }
}

