import { selector } from 'recoil';
import { fetchEventSchema } from '../api/mockSchema';
import type { EventSchema } from '../types/schema';

// Event schema state - fetched from "backend" (mock API)
// This is the only Recoil state we keep to simulate fetching data from a backend
export const eventSchemaState = selector<EventSchema>({
  key: 'eventSchemaState',
  get: async () => {
    const schema = await fetchEventSchema();
    return schema;
  },
});
