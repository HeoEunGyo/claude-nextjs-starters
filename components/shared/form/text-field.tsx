"use client"

import { useId } from "react"
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type TextFieldProps<T extends FieldValues> = {
  control: Control<T>
  name: FieldPath<T>
  label: string
  description?: string
  placeholder?: string
  type?: React.HTMLInputTypeAttribute
  autoComplete?: string
  multiline?: boolean
}

// react-hook-form + Field 조합. 라벨, 설명, 오류 메시지를 한 번에 처리합니다.
export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  multiline = false,
  type = "text",
  ...inputProps
}: TextFieldProps<T>) {
  const id = useId()
  const Component = multiline ? Textarea : Input

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          <Component
            {...field}
            {...inputProps}
            {...(multiline ? { rows: 5 } : { type })}
            id={id}
            aria-invalid={fieldState.invalid}
          />
          {description && <FieldDescription>{description}</FieldDescription>}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  )
}
