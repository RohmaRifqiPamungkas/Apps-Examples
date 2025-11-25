// RESPONSE MODEL
export interface ContactResponse {
  id: number;
  first_name: string;
  last_name: string | null;
  email: string | null;
  phone: string | null;
}

// REQUEST MODEL
export class CreateContactRequest {
  first_name!: string;
  last_name?: string;
  email?: string;
  phone?: string;
}
