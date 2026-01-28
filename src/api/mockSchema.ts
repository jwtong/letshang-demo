import type { EventSchema } from '../types/schema';

// Mock API response - simulates backend schema
export const mockEventSchema: EventSchema = {
  modules: [
    {
      id: 'capacity',
      name: 'Add Capacity',
      icon: 'HiUsers',
      fields: [
        {
          id: 'capacity',
          type: 'number',
          label: 'Capacity',
          placeholder: 'Maximum number of attendees',
          icon: 'HiUsers',
          validation: {
            required: false,
            min: 1,
            message: 'Capacity must be greater than 0',
          },
        },
      ],
    },
    {
      id: 'links',
      name: 'Add Links',
      icon: 'HiLink',
      fields: [
        {
          id: 'links',
          type: 'url-array',
          label: 'Links',
          placeholder: 'https://example.com',
          icon: 'HiLink',
          validation: {
            required: false,
            regex: '^(https?:\\/\\/)?([\\da-z\\.-]+)\\.([a-z\\.]{2,6})([\\/\\w \\.-]*)*\\/?$',
            message: 'Please enter a valid URL (e.g., https://example.com)',
          },
        },
      ],
    },
    {
      id: 'privacy',
      name: 'Add Privacy Policy',
      icon: 'HiShieldCheck',
      fields: [
        {
          id: 'privacy',
          type: 'textarea',
          label: 'Privacy Policy',
          placeholder: 'Enter privacy policy details',
          icon: 'HiShieldCheck',
          validation: {
            required: false,
          },
        },
      ],
    },
  ],
};

// Simulate API fetch with delay
export const fetchEventSchema = async (): Promise<EventSchema> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockEventSchema);
    }, 500); // Simulate network delay
  });
};
