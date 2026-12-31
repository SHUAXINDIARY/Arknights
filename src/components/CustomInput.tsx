import type { JSX } from "react";
import { Input, type InputProps } from "./ui";

interface CustomInputProps extends InputProps {
  onSave?: (val: string) => void;
  formValue?: string;
  fieldLabel?: string;
}

/** 文字输入依然即时保存，受控值保证返回编辑时展示当前草稿。 */
export default function CustomInput({ formValue, onSave, fieldLabel, label, ...props }: CustomInputProps): JSX.Element {
  return <Input {...props} value={formValue ?? ""} onValueChange={onSave} label={fieldLabel ?? label} />;
}
