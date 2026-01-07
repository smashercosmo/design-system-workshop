import { type ReactNode } from "react";

type Props = {
  blockSize?: string;
  inlineSize?: string;
  paddingInline?: string;
  borderRadius?: string;
  children: ReactNode;
};

export function ButtonEnhancer(props: Props) {
  const { children, blockSize, inlineSize, paddingInline, borderRadius } = props;

  return (
    <div>
      {children}
      <style>
        {`@scope {
           display: contents;
           --button-block-size-external: ${blockSize};
           --button-inline-size-external: ${inlineSize};
           --button-padding-inline-external: ${paddingInline};
           --button-border-radius-external: ${borderRadius};
         }`}
      </style>
    </div>
  );
}