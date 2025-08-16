export interface CreateUserDto {
  nome: string;
  email: string;
  senha: string;
  foto?: string;
}

export interface UpdateUserDto {
  nome?: string;
  email?: string;
  senha?: string;
  foto?: string;
}