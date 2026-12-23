/** "+251910214944" -> "+251 91 021 4944". Other countries are shown as given. */
export function formatPhone(e164: string): string {
  const et = /^\+251(\d{2})(\d{3})(\d{4})$/.exec(e164);
  return et ? `+251 ${et[1]} ${et[2]} ${et[3]}` : e164;
}
