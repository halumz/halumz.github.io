import { ReactNode } from 'react';

interface ItemLinkProps {
  href: string;
  children: ReactNode;
}

// a whole list item as one link, with a soft hover tint
const ItemLink = ({ href, children }: ItemLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group -mx-3 block rounded-md px-3 py-2 transition-colors hover:bg-colorText/5"
  >
    {children}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

// title row with the ↗ hint on the right: always shown on touch
// devices, only on hover or keyboard focus where the device can hover
const ItemTitle = ({ children }: { children: ReactNode }) => (
  <p className="flex items-start justify-between gap-3">
    <span>{children}</span>
    <span
      aria-hidden
      className="opacity-40 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:opacity-0"
    >
      ↗
    </span>
  </p>
);

export { ItemLink, ItemTitle };
