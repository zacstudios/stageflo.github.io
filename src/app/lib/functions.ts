/** The address of one of our server functions, or "" when the site was built without a server. */
export function functionUrl(name: string): string {
  const base = (
    process.env.NEXT_PUBLIC_SUPABASE_FUNCTION_URL?.trim() ||
    process.env.NEXT_PUBLIC_DOWNLOAD_LEAD_ENDPOINT?.trim() ||
    ""
  )
    .replace(/\/+$/, "")
    .replace(/\/capture-download-lead$/, "");
  return base && `${base}/${name}`;
}
