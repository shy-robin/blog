export type ContactIconName = "github" | "mail" | "qq" | "wechat" | "rss";

const paths: Record<ContactIconName, React.ReactNode> = {
  github: (
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.1-.4-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  qq: (
    <>
      <path d="M12 3c-2.5 0-4 2-4 5v3c-1.5 1.5-2 3-2 5 0 1 .5 2 1.5 2.5L6 20h12l-1.5-1.5c1-.5 1.5-1.5 1.5-2.5 0-2-.5-3.5-2-5V8c0-3-1.5-5-4-5Z" />
      <path d="M10.2 9.5h.1M13.8 9.5h.1" strokeWidth="2.4" />
    </>
  ),
  wechat: (
    <>
      <path d="M9 5.5c-3.6 0-6.5 2.3-6.5 5.2 0 1.6.9 3 2.3 4L4 17.5l2.8-1.3c.6.2 1.2.3 1.9.3 3.6 0 6.5-2.3 6.5-5.2S12.6 5.5 9 5.5Z" />
      <path d="M15.5 11.5c3 0 5.5 2 5.5 4.5 0 1.3-.7 2.5-1.9 3.3L19.5 21l-2.2-1c-.4.1-.9.2-1.3.2-3 0-5.5-2-5.5-4.5s2.5-4.2 5.5-4.2Z" />
    </>
  ),
  rss: (
    <>
      <circle cx="5" cy="19" r="1" />
      <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
    </>
  ),
};

export function ContactIcon({ name }: { name: ContactIconName }) {
  const filled = name === "github";
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
