import { z } from 'zod';

const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;

export const eventSchema = z.object({
  title: z.string().min(1, 'Event name is required').max(100, 'Event name must be 100 characters or less'),
  phoneNumber: z.string().min(1, 'Phone number is required').regex(/^[\d\s\-\+\(\)]+$/, 'Please enter a valid phone number'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  location: z.string().min(1, 'Location is required').max(200, 'Location must be 200 characters or less'),
  costPerPerson: z.string().optional(),
  description: z.string().min(1, 'Description is required').max(500, 'Description must be 500 characters or less'),
  capacity: z.number({
    invalid_type_error: 'Capacity must be a valid number',
  }).positive('Capacity must be greater than 0').int('Capacity must be a whole number').optional(),
  links: z.array(
    z.object({
      url: z.string()
        .min(1, 'Link cannot be empty')
        .regex(urlRegex, 'Please enter a valid URL (e.g., https://example.com)')
    })
  ).optional(),
  privacy: z.string().optional(),
  eventImage: z.string().nullable(),
  backgroundImage: z.string().nullable(),
});

export type EventFormData = z.infer<typeof eventSchema>;
