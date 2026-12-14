import { createLink } from "@tanstack/react-router";
import { Anchor, type AnchorProps } from "@mantine/core";
import { forwardRef, type AnchorHTMLAttributes } from "react";

// A Mantine <a> styled like Anchor. Wrapped by createLink below.
const MantineAnchor = forwardRef<
  HTMLAnchorElement,
  AnchorProps & AnchorHTMLAttributes<HTMLAnchorElement>
>((props, ref) => <Anchor ref={ref} {...props} />);
MantineAnchor.displayName = "MantineAnchor";

/**
 * Internal link: router navigation (type-checked `to`, no full page reload)
 * with Mantine Anchor styling. Use it for every link inside the site.
 * External links (WhatsApp, Instagram): use Mantine <Anchor href=...> directly.
 *
 * @example <AppLink to="/">דף הבית</AppLink>
 */
export const AppLink = createLink(MantineAnchor);
