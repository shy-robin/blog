const collator = new Intl.Collator("zh-u-co-pinyin");

const initialBoundaries: [string, string][] = [
  ["阿", "A"],
  ["芭", "B"],
  ["擦", "C"],
  ["搭", "D"],
  ["蛾", "E"],
  ["发", "F"],
  ["噶", "G"],
  ["哈", "H"],
  ["击", "J"],
  ["喀", "K"],
  ["垃", "L"],
  ["妈", "M"],
  ["拿", "N"],
  ["哦", "O"],
  ["啪", "P"],
  ["期", "Q"],
  ["然", "R"],
  ["撒", "S"],
  ["塌", "T"],
  ["挖", "W"],
  ["昔", "X"],
  ["压", "Y"],
  ["匝", "Z"],
];

const han = /^\p{Script=Han}$/u;

export function tagInitial(name: string) {
  const first = name.trim().charAt(0);
  if (/^[A-Za-z]$/.test(first)) return first.toUpperCase();
  if (!han.test(first)) return "#";
  let initial = "#";
  for (const [char, letter] of initialBoundaries) {
    if (collator.compare(first, char) >= 0) initial = letter;
  }
  return initial;
}

export function groupTagsByInitial<T extends { name: string }>(tags: T[]) {
  const groups = new Map<string, T[]>();
  const sorted = [...tags].sort((a, b) => collator.compare(a.name, b.name));
  for (const tag of sorted) {
    const initial = tagInitial(tag.name);
    groups.set(initial, [...(groups.get(initial) || []), tag]);
  }
  return Array.from(groups, ([initial, items]) => ({
    initial,
    tags: items,
  })).sort((a, b) => {
    if (a.initial === b.initial) return 0;
    if (a.initial === "#") return 1;
    if (b.initial === "#") return -1;
    return a.initial < b.initial ? -1 : 1;
  });
}
