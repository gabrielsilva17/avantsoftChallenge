export type Sale = {
  id: string;
  value: number;
  date: string;
};

export type Client = {
  id: string;
  name: string;
  email: string;
  birthDate: string;
  sales?: Sale[];
};

export type CreateClientRequest = {
  name: string;
  email: string;
  birthDate: string;
};

export type ClientsResponse = {
  data: Client[];
  total: number;
  page: number;
  limit: number;
};
