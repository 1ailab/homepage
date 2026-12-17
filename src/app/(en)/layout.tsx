import { en } from "../_i18n/en";
import { buildMetadata, RootShell, siteViewport } from "../_components/root-shell";

export const metadata = buildMetadata(en);
export const viewport = siteViewport;

export default function EnglishRootLayout({ children }: LayoutProps<"/">) {
  return <RootShell locale="en">{children}</RootShell>;
}
