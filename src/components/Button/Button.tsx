import { forwardRef, type ForwardedRef, type ReactNode } from "react";
import {
  Button as ReactAriaButton,
  type ButtonProps as AriaButtonProps,
} from "react-aria-components";
import clsx from "clsx";

import styles from "./Button.module.css";

export type ButtonProps = Pick<
  AriaButtonProps,
  "onPress" | "isDisabled" | "type"
> & {
    size?: "small" | "medium" | "large";
    children?: ReactNode;
  };

export const Button = forwardRef(
  (
    { size = "medium", children, onPress, isDisabled, type }: ButtonProps,
    ref: ForwardedRef<HTMLButtonElement>
  ) => {
    return (
      <ReactAriaButton
        type={type}
        onPress={onPress}
        isDisabled={isDisabled}
        className={clsx(styles.root, styles[size])}
        ref={ref}
      >
        <div className={styles.content}>{children}</div>
      </ReactAriaButton>
    );
  }
);
