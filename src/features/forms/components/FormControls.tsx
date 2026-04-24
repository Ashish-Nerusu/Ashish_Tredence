import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";

export const FormField: React.FC<{
  label: string;
  error?: string;
  children: React.ReactNode;
}> = ({ label, error, children }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
      {label}
    </label>
    {children}
    {error && <p className="text-[10px] text-red-500 font-medium">{error}</p>}
  </div>
);

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>((props, ref) => (
  <input
    ref={ref}
    className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
    {...props}
  />
));

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ children, ...props }, ref) => (
  <select
    ref={ref}
    className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
    {...props}
  >
    {children}
  </select>
));

export const Checkbox = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>((props, ref) => (
  <div className="flex items-center gap-2">
    <input
      type="checkbox"
      ref={ref}
      className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
      {...props}
    />
    <span className="text-sm text-slate-600 font-medium">{props.title}</span>
  </div>
));

export const KeyValueField: React.FC<{ name: string; label: string }> = ({
  name,
  label,
}) => {
  const { register, control } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  return (
    <FormField label={label}>
      <div className="space-y-2">
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2 items-start">
            <div className="flex-1 space-y-1">
              <Input
                placeholder="Key"
                {...register(`${name}.${index}.key` as const)}
              />
            </div>
            <div className="flex-1 space-y-1">
              <Input
                placeholder="Value"
                {...register(`${name}.${index}.value` as const)}
              />
            </div>
            <button
              type="button"
              onClick={() => remove(index)}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => append({ key: "", value: "" })}
          className="w-full flex items-center justify-center gap-2 py-2 border border-dashed border-slate-300 rounded-md text-xs font-medium text-slate-500 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 transition-all"
        >
          <Plus size={14} />
          Add Property
        </button>
      </div>
    </FormField>
  );
};
