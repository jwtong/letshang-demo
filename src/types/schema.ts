export interface ModuleField {
  id: string;
  type: 'text' | 'number' | 'textarea' | 'url-array';
  label: string;
  placeholder?: string;
  icon: string;
  validation?: {
    required?: boolean;
    min?: number;
    max?: number;
    regex?: string;
    message?: string;
  };
}

export interface Module {
  id: string;
  name: string;
  icon: string;
  fields: ModuleField[];
}

export interface EventSchema {
  modules: Module[];
}
