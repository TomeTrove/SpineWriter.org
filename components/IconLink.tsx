import type { IconType } from "react-icons";

type Props = {
  href: string;
  label: string;
  icon: IconType;
};

/** Icon-only external link. The label is the accessible name and also drives the hover/focus tooltip. */
export default function IconLink({ href, label, icon: Icon }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="icon-link"
      aria-label={label}
      data-tooltip={label}
    >
      <Icon aria-hidden="true" focusable="false" />
    </a>
  );
}
