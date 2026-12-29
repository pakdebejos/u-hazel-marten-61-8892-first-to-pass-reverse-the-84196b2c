const fs = require('fs');
const path = require('path');
// Byte-exact line reversal: only the LF byte (0x0A) ends a line, and LF
// never occurs inside a UTF-8 multibyte sequence, so scanning raw bytes
// preserves every character exactly, including a leading byte-order mark,
// carriage returns, NULs and combining marks. A trailing LF ends the
// last line instead of starting an extra empty one; a last line without
// a newline still counts and gains one in the answer.
const name = fs.readdirSync('/input')[0];
const b = fs.readFileSync(path.join('/input', name));
let out;
if (b.length === 0) {
  out = Buffer.alloc(0);
} else {
  const starts = [0];
  let i = -1;
  while ((i = b.indexOf(10, i + 1)) !== -1) starts.push(i + 1);
  const endsWithLf = b[b.length - 1] === 10;
  const lines = endsWithLf ? starts.length - 1 : starts.length;
  out = Buffer.alloc(b.length + (endsWithLf ? 0 : 1));
  let pos = 0;
  for (let k = lines - 1; k >= 0; k--) {
    const s = starts[k];
    const e = k + 1 < starts.length ? starts[k + 1] - 1 : b.length;
    pos += b.copy(out, pos, s, e);
    out[pos++] = 10;
  }
}
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync(path.join('/output', name.replace(/\.in$/, '.out')), out);
