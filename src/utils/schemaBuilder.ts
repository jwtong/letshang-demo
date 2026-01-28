import { z } from 'zod';
import type { EventSchema, Module } from '../types/schema';

// Base schema for required fields
const baseEventSchema = z.object({
  title: z.string().min(1, 'Event name is required').max(100, 'Event name must be 100 characters or less'),
  phoneNumber: z.string().min(1, 'Phone number is required').regex(/^[\d\s\-\+\(\)]+$/, 'Please enter a valid phone number'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  location: z.string().min(1, 'Location is required').max(200, 'Location must be 200 characters or less'),
  costPerPerson: z.string().optional(),
  description: z.string().min(1, 'Description is required').max(500, 'Description must be 500 characters or less'),
  eventImage: z.string().nullable(),
  backgroundImage: z.string().nullable(),
});

// Build Zod validator for a single module
const buildModuleValidation = (module: Module) => {
  const moduleSchema: Record<string, z.ZodTypeAny> = {};

  for (const field of module.fields) {
    let fieldSchema: z.ZodTypeAny;

    switch (field.type) {
      case 'number': {
        let numberSchema = z.coerce.number({
          message: field.validation?.message || 'Must be a valid number',
        });

        if (field.validation?.min !== undefined) {
          numberSchema = numberSchema.min(field.validation.min, field.validation.message);
        }

        fieldSchema = field.validation?.required ? numberSchema : numberSchema.optional();
        break;
      }

      case 'url-array': {
        const urlSchema = z.string()
          .min(1, 'Link cannot be empty')
          .regex(
            new RegExp(field.validation?.regex || '.*'),
            field.validation?.message || 'Invalid URL'
          );

        fieldSchema = z.array(z.object({ url: urlSchema })).optional();
        break;
      }

      case 'textarea':
      case 'text':
      default: {
        let stringSchema = z.string();

        if (field.validation?.min !== undefined) {
          stringSchema = stringSchema.min(field.validation.min, field.validation.message || 'Field is required');
        }

        if (field.validation?.max !== undefined) {
          stringSchema = stringSchema.max(field.validation.max, field.validation.message || 'Field is too long');
        }

        if (field.validation?.regex) {
          stringSchema = stringSchema.regex(
            new RegExp(field.validation.regex),
            field.validation.message || 'Invalid format'
          );
        }

        fieldSchema = field.validation?.required ? stringSchema : stringSchema.optional();
        break;
      }
    }

    moduleSchema[field.id] = fieldSchema;
  }

  return moduleSchema;
};

// Build dynamic Zod schema based on fetched event schema
export const buildEventSchema = (eventSchema: EventSchema, activeModuleIds: Set<string>) => {
  let dynamicSchema = baseEventSchema.shape;

  // Add validation for active modules
  for (const module of eventSchema.modules) {
    if (activeModuleIds.has(module.id)) {
      const moduleValidation = buildModuleValidation(module);
      dynamicSchema = { ...dynamicSchema, ...moduleValidation };
    }
  }

  return z.object(dynamicSchema);
};

// Export type for the event form data
export type DynamicEventFormData = z.infer<ReturnType<typeof buildEventSchema>>;
