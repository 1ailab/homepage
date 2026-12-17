import { ko } from "../_i18n/ko";
import { buildMetadata, RootShell, siteViewport } from "../_components/root-shell";

export const metadata = buildMetadata(ko);
export const viewport = siteViewport;

export default function KoreanRootLayout({ children }: LayoutProps<"/">) {
  return <RootShell locale="ko">{children}</RootShell>;
}
