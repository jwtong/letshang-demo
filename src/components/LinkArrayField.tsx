import { useFieldArray, type Control, type FieldErrors, type UseFormRegister } from 'react-hook-form';
import { HiPlus } from 'react-icons/hi';
import type { EventFormData } from '../schemas/eventSchema';
import { getIcon } from '../utils/iconMapper';
import { GlassInput } from './GlassInput';

interface LinkArrayFieldProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  field: any;
  control: Control<EventFormData>;
  register: UseFormRegister<EventFormData>;
  errors: FieldErrors<EventFormData>;
}

export function LinkArrayField({ field, control, register, errors }: LinkArrayFieldProps) {
  const { fields: linkFields, append, remove } = useFieldArray({
    control,
    name: field.id as 'links',
  });

  const IconComponent = getIcon(field.icon);

  return (
    <div>
      <label className="block text-sm font-medium mb-2">{field.label}</label>
      <div className="space-y-2">
        {linkFields.map((linkField, index) => (
          <div key={linkField.id} className="flex gap-2">
            <GlassInput
              icon={<IconComponent className="h-5 w-5" />}
              register={register(`links.${index}.url`)}
              placeholder={field.placeholder}
              className="bg-black/20"
              containerClassName="flex-1"
              error={errors?.links?.[index]?.url?.message}
            />
            <button
              type="button"
              onClick={() => remove(index)}
              className="px-4 py-3 bg-red-500/30 hover:bg-red-500/40 backdrop-blur-md border border-white/30 rounded-lg transition-all shrink-0"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => append({ url: '' })}
          className="w-full px-4 py-3 bg-black/20 hover:bg-black/30 backdrop-blur-md border border-white/30 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <HiPlus className="h-4 w-4" />
          Add Link
        </button>
      </div>
    </div>
  );
}
