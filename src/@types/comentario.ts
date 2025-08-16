export interface CreateComentarioDto {
  conteudo: string;
  postId: string;
}

export interface UpdateComentarioDto {
  conteudo?: string;
}