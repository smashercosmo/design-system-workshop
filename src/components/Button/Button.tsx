import { forwardRef, type ForwardedRef, type ReactNode } from "react";
import {
  Button as ReactAriaButton,
  type ButtonProps as AriaButtonProps,
} from "react-aria-components";
import clsx from "clsx";

import styles from "./Button.module.css";

export type ButtonProps = Pick<
  AriaButtonProps,
  "onPress" | "isDisabled" | "type" | "slot" | "className" | "style"
> & {
    size?: "small" | "medium" | "large";
    children?: ReactNode;
  };

export const Button = forwardRef(
  (
    { size = "medium", children, onPress, isDisabled, type, slot, style, className }: ButtonProps,
    ref: ForwardedRef<HTMLButtonElement>
  ) => {
    return (
      <ReactAriaButton
        type={type}
        slot={slot}
        onPress={onPress}
        isDisabled={isDisabled}
        style={style}
        className={clsx(styles.root, styles[size], className)}
        ref={ref}
      >
        <div className={styles.content}>{children}</div>
      </ReactAriaButton>
    );
  }
);
