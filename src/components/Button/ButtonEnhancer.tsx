import { type ReactNode } from "react";

type Props = {
  blockSize?: string;
  inlineSize?: string;
  paddingInline?: string;
  borderRadius?: string;
  children: ReactNode;
}

export function ButtonEnhancer(props: Props) {
  const { children, inlineSize, blockSize, paddingInline, borderRadius } = props;
  return (
    <div
      style={{
        display: "contents",
        "--button-inline-size": blockSize,
        "--button-block-size": inlineSize,
        "--button-padding-inline": paddingInline,
        "--button-border-radius": borderRadius,
      }}
    >
      {children}
    </div>
  );
}
