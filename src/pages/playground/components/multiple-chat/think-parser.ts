/**
 * The stream provides full snapshots. A completed local tool result, edit, or
 * retry can replace an earlier snapshot and may be shorter than its prefix.
 * Keep parsing pure so abandoned React renders cannot change the next answer.
 */
export default function parseMessageContent(content: string) {
  let thought = '';
  let result = '';
  let collecting = false;
  let offset = 0;
  for (const match of content.matchAll(/<\/?think>/g)) {
    const index = match.index!;
    const part = content.slice(offset, index);
    if (match[0] === '<think>') {
      if (collecting) continue;
      result += part;
      collecting = true;
    } else {
      // Some providers omit the opening marker.
      if (!collecting) {
        thought += result;
        result = '';
      }
      thought += part;
      collecting = false;
    }
    offset = index + match[0].length;
  }
  if (collecting) thought += content.slice(offset);
  else result += content.slice(offset);
  return { thought: thought.trim(), result, isThinking: collecting };
}
