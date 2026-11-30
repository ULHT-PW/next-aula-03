// models/interfaces.ts
export interface Joke {
  "id": number,
  "type": string,
  "setup": string,
  "punchline": string
}

export interface Amigo {
  id: number, 
  nome: string, 
  idade: number 
}

export interface Geo {
  lat: string;
  lng: string;
}

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

export interface Produto {
    id: number
    title: string
    image: string
}