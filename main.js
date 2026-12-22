// Crescode runs this file from the top for every call, then asks for one result.
// Nothing is remembered between calls, so everything has to come from the input.

const hasPurpose = (fn) => fn.role.trim() !== '';

crescode.register({
  // One entry for each of "marks" in plugin.json. Return the ids of the functions to mark.
  marks: {
    'no-purpose': ({ design }) => design.functions.filter((fn) => !hasPurpose(fn)).map((fn) => fn.id),
  },

  // "panel": true in plugin.json makes Crescode call this for the selected function.
  panel({ design }, functionId) {
    const fn = design.functions.find((f) => f.id === functionId);
    return hasPurpose(fn) ? [] : [{ value: crescode.t('missing') }]; // the text comes from ja.json or en.json
  },
});
