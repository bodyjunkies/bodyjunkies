const STARTER_PACK_BASE_URL =
  "https://momence.com/Bodyjunkies/membership/Starter-Pack/1014189";

export default function Head() {
  return <link rel="prefetch" href={STARTER_PACK_BASE_URL} as="document" />;
}
