# 🎬 Filmes App

Aplicação em React que consome a API do TMDB para buscar filmes, exibir detalhes e montar uma lista de favoritos.

---

## 🚀 Funcionalidades

- 🔎 **Busca de filmes** por nome
- 📄 **Detalhes completos** dos filmes (título, sinopse, nota, lançamento etc.)
- ⭐ **Favoritar filmes** e salvar no `localStorage`
- 📄 **Paginação** para navegar pelos resultados
- ⚠️ **Tratamento de loading e erros**
- 🌙 **Persistência dos favoritos** mesmo após recarregar a página

---

## 🖼️ Telas

- **Home**: Campo de busca, resultados e botões de detalhes/favoritar
- **Detalhes**: Informações completas de um filme selecionado
- **Favoritos**: Lista de filmes favoritados, com opção de remover

---

## 🔧 Tecnologias usadas

- [React](https://reactjs.org/)
- [React Router DOM](https://reactrouter.com/)
- [TMDB API](https://www.themoviedb.org/)
- [Vite](https://vitejs.dev/)
- [CSS simples](https://developer.mozilla.org/en-US/docs/Web/CSS)

---

## 📦 Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/nome-do-repo.git

# Acesse a pasta
cd nome-do-repo

# Instale as dependências
npm install

# Crie um arquivo .env com sua chave da API do TMDB
VITE_TMDB_KEY=sua_chave_aqui

# Inicie o servidor
npm run dev