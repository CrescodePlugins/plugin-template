// Crescode runs this file from the top for every call, then asks for one result.
// Nothing is remembered between calls, so everything has to come from the input.

/** The functions that call `id`, not counting itself. */
function callersOf(design, id) {
  return design.calls.filter((call) => call.targetId === id && call.sourceId !== id).map((call) => call.sourceId);
}

/** Follows the arrows backwards, one step at a time, until nothing new turns up. */
function findAffected(design, id) {
  const direct = [...new Set(callersOf(design, id))];
  const seen = new Set([id, ...direct]); // also ends the search when functions call each other
  const indirect = [];
  const queue = [...direct];
  while (queue.length > 0) {
    for (const caller of callersOf(design, queue.shift())) {
      if (seen.has(caller)) continue;
      seen.add(caller);
      indirect.push(caller);
      queue.push(caller);
    }
  }
  return { direct, indirect };
}

/** One line per function, such as "login (api/auth.py)". */
function toLines(design, ids) {
  const lines = ids.map((id) => {
    const fn = design.functions.find((f) => f.id === id);
    const file = design.files.find((f) => f.id === fn.fileId);
    return `${fn.name} (${file.name})`;
  });
  return lines.join('\n').slice(0, 5000); // Crescode refuses longer values
}

crescode.register({
  // "panel": true in plugin.json makes Crescode call this for the selected function.
  panel({ design }, functionId) {
    const { direct, indirect } = findAffected(design, functionId);
    if (direct.length === 0) return [{ value: crescode.t('none') }];

    const rows = [{ label: crescode.t('direct'), value: toLines(design, direct) }];
    if (indirect.length > 0) rows.push({ label: crescode.t('indirect'), value: toLines(design, indirect) });
    return rows;
  },
});
