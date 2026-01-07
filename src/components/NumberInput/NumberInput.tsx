import { forwardRef, type ForwardedRef } from "react";

import AddIcon from "@icons/add.svg?react";
import RemoveIcon from "@icons/remove.svg?react";
import { Button } from "@/components/Button/Button";
import styles from "./NumberInput.module.css";
import {
  Group,
  Input as AriaInput,
  NumberField as AriaNumberField,
  type NumberFieldProps,
} from "react-aria-components";
import { ButtonEnhancer } from "@/components/Button/ButtonEnhancer";

type Props = Pick<
  NumberFieldProps,
  | "value"
  | "defaultValue"
  | "onChange"
  | "minValue"
  | "maxValue"
  | "step"
  | "isDisabled"
  | "children"
>;

export const NumberInput = forwardRef(
  (props: Props, ref: ForwardedRef<HTMLInputElement>) => {
    return (
      <AriaNumberField {...props} className={styles.field}>
        <Group className={styles.group}>
          <div className={styles.adornment}>
            <ButtonEnhancer
              blockSize="1.25rem"
              inlineSize="1.25rem"
              paddingInline="0"
              borderRadius="0.125rem"
            >
              <Button size="small" slot="decrement" aria-label="Decrease">
                <AddIcon width="1rem" height="1rem" display="block" />
              </Button>
            </ButtonEnhancer>
          </div>
          <AriaInput ref={ref} />
          <div className={styles.adornment}>
            <ButtonEnhancer
              blockSize="1.25rem"
              inlineSize="1.25rem"
              paddingInline="0"
              borderRadius="0.125rem"
            >
              <Button size="small" slot="increment" aria-label="Increase">
                <RemoveIcon width="1rem" height="1rem" display="block" />
              </Button>
            </ButtonEnhancer>
          </div>
        </Group>
      </AriaNumberField>
    );
  }
);
