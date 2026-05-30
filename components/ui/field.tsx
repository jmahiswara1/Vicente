import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { useId } from 'react'
import { cn } from '@/lib/utils'

const FIELD_BASE =
  'border-border focus:border-fg-strong placeholder:text-muted/60 w-full border-b bg-transparent py-3 text-body-md outline-none transition-colors focus:border-b-2'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
  error?: string
}

export function Field({ label, hint, error, className, id, ...rest }: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="label text-fg-strong block">
        {label}
      </label>
      <input
        id={inputId}
        className={cn(FIELD_BASE, error && 'border-accent', className)}
        {...rest}
      />
      {error ? (
        <p className="caption text-accent">{error}</p>
      ) : hint ? (
        <p className="caption text-muted">{hint}</p>
      ) : null}
    </div>
  )
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
  hint?: string
  error?: string
}

export function TextField({ label, hint, error, className, id, ...rest }: TextareaProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="label text-fg-strong block">
        {label}
      </label>
      <textarea
        id={inputId}
        className={cn(FIELD_BASE, 'min-h-32 resize-y', error && 'border-accent', className)}
        {...rest}
      />
      {error ? (
        <p className="caption text-accent">{error}</p>
      ) : hint ? (
        <p className="caption text-muted">{hint}</p>
      ) : null}
    </div>
  )
}
