import { cookies } from "next/headers";

// Luxury mode on or off, read on the server from the "lux" cookie that the
// header's LuxurySwitch sets ("1" = on). No cookie, or any other value, means
// off: the site exactly as it is without luxury mode, which stays the default.
// Server components call this and pass `lux` down as a prop, like getLang().
export async function getLux() {
  return (await cookies()).get("lux")?.value === "1";
}
