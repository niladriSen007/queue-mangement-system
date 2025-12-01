
export interface QueurFormProps {
  addToQueue: (customer: Customer) => void;
}
export interface Customer { id: string, name: string; service: string; status: string }