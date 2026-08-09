# 📱 App_Agenda_e_Perfil_RN

Este projeto foi desenvolvido com o objetivo de oferecer uma solução prática para gerenciamento de perfil e consulta de contatos do dispositivo, combinando acesso à galeria de imagens e integração com a agenda telefônica local do smartphone.

---

## 📱 Funcionalidades

### 📸 Foto de Perfil
* **Seleção da Galeria:** Acesso seguro à galeria do dispositivo para escolha de foto de perfil.
* **Pré-visualização:** Exibição da imagem selecionada em formato circular estilizado com bordas personalizadas.
* **Gerenciamento de Permissões:** Solicitação automática de permissões para acessar as mídias do dispositivo.

### 📇 Agenda de Contatos
* **Leitura da Agenda:** Leitura e exibição automática dos contatos salvos no smartphone.
* **Ordem Alfabética:** Lista organizada automaticamente de A a Z por nome.
* **Filtro de Duplicados:** Algoritmo inteligente que remove números de telefone idênticos repetidos no mesmo registro.
* **Avatares Personalizados:** Gerador de avatares circulares com a inicial do nome de cada contato.
* **Atualização em Tempo Real:** Botão para recarregar a lista de contatos instantaneamente.

---

## 👥 Equipe e Responsabilidades

A divisão de tarefas para o desenvolvimento deste projeto foi organizada da seguinte forma:

* 🎨 **Design de Interface & UI/UX**
  └─ [Seu Nome]

* 💻 **Desenvolvimento Mobile (React Native)**
  └─ [Seu Nome]

---

## 🛠 Tecnologias Utilizadas

* **React Native** (Framework principal)
* **Expo Framework** (Plataforma de desenvolvimento)
* **expo-contacts** (Acesso à agenda de contatos do dispositivo)
* **expo-image-picker** (Acesso à galeria e seleção de imagens)
* **@expo/vector-icons** (Biblioteca de ícones FontAwesome5)

---

## 📋 Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:
1. **Node.js** (Versão 18.x ou superior recomendada)
2. **NPM** ou **Yarn** (Gerenciadores de pacotes)
3. **Expo Go** instalado no seu celular (Android/iOS) ou um **Emulador** (Android Studio / Xcode)

---

## 🚀 Como Executar o Projeto

Siga os passos abaixo para configurar o ambiente local:

### 1. Clonar o Repositório
Abra o terminal e digite:
```bash
git clone https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
```

### 2. Entrar na Pasta do Projeto
```bash
cd NOME_DO_REPOSITORIO
```

### 3. Instalar as Dependências
Execute o comando abaixo para instalar todos os pacotes necessários:
```bash
npm install
```

### 4. Iniciar o Servidor de Desenvolvimento
Rode o comando do Expo para gerar o QR Code:
```bash
npx expo start
```

### 5. Visualizar o App
* Abra o aplicativo **Expo Go** no seu celular e escaneie o **QR Code** exibido no terminal.
* Ou pressione `a` no terminal para abrir no emulador Android, ou `i` para o emulador iOS.

---

✨ Desenvolvido durante a aula de programação em React Native!
```