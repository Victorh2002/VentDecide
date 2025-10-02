# VentDecide 🌬️

![Logo do VentDecide](./src/assets/logoventdecide.png)

## 📄 Descrição

**VentDecide** é um aplicativo móvel multiplataforma, desenvolvido como um Trabalho de Conclusão de Curso (TCC), com o objetivo de servir como uma ferramenta de treinamento para profissionais e estudantes da área da saúde. O app auxilia na tomada de decisão em ventilação mecânica, permitindo a criação, gerenciamento e análise de casos de estudo clínicos.

## ✨ Funcionalidades Principais

- **Autenticação de Usuário Completa:**
  - Tela de Login e Cadastro de profissionais.
  - Fluxo seguro de "Esqueci minha senha" com envio de e-mail e redefinição via deep linking.
- **Gerenciamento de Casos de Estudo (CRUD):**
  - Criação de novos casos clínicos através de um formulário dinâmico de múltiplos passos.
  - Listagem, edição e exclusão (soft delete) dos casos salvos.
- **Formulário Inteligente:**
  - Coleta de dados do paciente, motivos da intubação, gasometria e parâmetros ventilatórios.
  - Cálculos dinâmicos em tempo real (Idade, Peso Predito, IMC).
- **Apoio à Decisão Clínica:**
  - Cálculo e interpretação de dados da gasometria (Relação PaO₂/FiO₂, Gap Aniônico, etc.).
  - Geração de sugestões de parâmetros ventilatórios iniciais com base nos dados fornecidos.
- **Interface Reativa e Profissional:**
  - Construído com componentes modernos e com uma arquitetura de estado centralizada.

## 🛠️ Tecnologias Utilizadas

### Frontend (Este Repositório)
- **React Native:** Estrutura principal para o desenvolvimento móvel.
- **React Navigation:** Para gerenciamento de telas e navegação.
- **React Native Paper:** Biblioteca de componentes para a interface do usuário (UI).
- **Context API:** Para gerenciamento de estado global (autenticação e dados dos casos).
- **Axios:** Para realizar as chamadas HTTP para o backend.
- **NetInfo:** Para verificação de conectividade com a internet.

### Backend (Repositório Separado)
- **Node.js com Express:** Para a construção da API RESTful.
- **Prisma ORM:** Para interação com o banco de dados.
- **PostgreSQL:** Banco de dados relacional para persistência dos dados.
- **JWT (JSON Web Tokens) & bcryptjs:** Para autenticação e segurança de senhas.
- **Nodemailer:** Para o serviço de envio de e-mails da funcionalidade "Esqueci minha senha".

## 🚀 Como Executar o Projeto

> **Nota**: Certifique-se de que você já configurou o ambiente de desenvolvimento para React Native conforme a [documentação oficial](https://reactnative.dev/docs/environment-setup).

1.  **Clone o repositório:**
    ```sh
    git clone [https://github.com/victorh2002/ventdecide.git](https://github.com/victorh2002/ventdecide.git)
    cd ventdecide
    ```

2.  **Instale as dependências:**
    ```sh
    npm install
    ```

3.  **Configure o Backend:**
    - Clone e configure o repositório da API: `https://github.com/victorh2002/ventdecide_api`
    - Siga as instruções no `README` do backend para iniciar o servidor.
    - Certifique-se de que a URL da API nos arquivos de serviço (`src/services/`) está apontando para o seu servidor backend em execução.

4.  **Inicie o Metro Bundler:**
    ```sh
    npm start
    ```

5.  **Execute o aplicativo (em outro terminal):**
    ```sh
    # Para Android
    npm run android

    # Para iOS
    cd ios && pod install && cd ..
    npm run ios
    ```

## 👨‍💻 Autor

- **Victor Hugo Franciscon** - [victorh2002](https://github.com/victorh2002)