export function validate(t, b) {
  let e = {};
  if (!t.trim()) e.t = "Required";
  else if (/\d/.test(t)) e.t = "No digits";
  else if (t.length > 30) e.t = "Max 30";
  if (!b.trim()) e.b = "Required";
  else if (/\d/.test(b)) e.b = "No digits";
  return e;
}
