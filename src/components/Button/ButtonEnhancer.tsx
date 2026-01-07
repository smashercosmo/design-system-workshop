import { type ReactNode } from "react";

type Props = {
  blockSize?: string;
  inlineSize?: string;
  paddingInline?: string;
  borderRadius?: string;
  children: ReactNode;
};

export function ButtonEnhancer(props: Props) {
  const { children, inlineSize, blockSize, paddingInline, borderRadius } =
    props;
  return (
    <div>
      {children}
      <style>
        {`@scope {
           display: contents;
           --button-block-size: ${blockSize};
           --button-inline-size: ${inlineSize};
           --button-padding-inline: ${paddingInline};
           --button-border-radius: ${borderRadius};
         }`}
      </style>
    </div>
  );
}
