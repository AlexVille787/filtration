export interface Service {
  id: string;
  name: string;
  price: number;
}

export interface FormErrors {
  name?: string;
  price?: string;
}

export interface FormState {
  name: string;
  price: string;
  editingId: string | null;
  errors: FormErrors;
}

export interface FilterState {
  searchTerm: string;
}

export interface ServicesState {
  items: Service[];
}

export interface RootState {
  services: ServicesState;
  filter: FilterState;
  form: FormState;
}
