# LembraPet Mobile (React Native + Expo)

Este é o aplicativo móvel do projeto LembraPet, desenvolvido em **React Native** com **Expo** e **TypeScript**, seguindo o estilo visual do frontend de referência e conectado ao backend Spring Boot fornecido.

## 🚀 Como Rodar o Projeto

### Pré-requisitos

Certifique-se de ter o Node.js, pnpm (ou npm/yarn) e o Expo CLI instalados.

1.  **Instalar Dependências:**
    ```bash
    pnpm install
    # ou npm install
    # ou yarn install
    ```

2.  **Configurar o Backend:**
    O backend Spring Boot (`https://github.com/RenanFerreirax/teste-dobackend`) deve estar rodando em sua máquina.

3.  **Configurar Variável de Ambiente:**
    O arquivo `.env` já foi criado na raiz do projeto. **Você DEVE editá-lo** para configurar o IP da sua máquina onde o backend está rodando.

    **`.env`**
    ```
    # Endereço IP da máquina onde o backend Spring Boot está rodando.
    # Se estiver usando o emulador Android, use 10.0.2.2.
    # Se estiver usando o emulador iOS, use localhost.
    # Se estiver usando um dispositivo físico na mesma rede, use o IP local da sua máquina (ex: 192.168.1.x).
    # A porta do backend é 8080.
    API_IP=SEU_IP_AQUI
    ```
    **Exemplo para Android Emulator:** `API_IP=10.0.2.2`
    **Exemplo para Dispositivo Físico (IP Local):** `API_IP=192.168.1.10`

4.  **Iniciar o Aplicativo:**
    ```bash
    npx expo start
    ```
    Isso abrirá o Metro Bundler. Você pode escanear o QR Code com o aplicativo Expo Go no seu celular ou emulador.

## ⚙️ Tecnologias Principais

*   **React Native**
*   **Expo** (Managed Workflow)
*   **TypeScript**
*   **React Navigation** (Stack e Bottom Tabs)
*   **Axios** (para requisições HTTP)
*   **expo-secure-store** (para armazenamento seguro do token)
*   **date-fns** (para formatação de datas)

## 🧱 Estrutura do Projeto

O projeto segue a estrutura solicitada:

```
lembrapet-mobile/
├── src/
│   ├── screens/          # Telas principais (Login, Home, Perfil, etc.)
│   ├── components/       # Componentes reutilizáveis (Botão, Input, Card)
│   ├── navigation/       # Configuração de navegação (AuthStack, AppStack, Routes)
│   ├── contexts/         # Context API (AuthContext, RemindersContext)
│   ├── services/         # Configuração da API (api.ts)
│   ├── utils/            # Utilitários (styles.ts)
│   ├── hooks/            # Hooks customizados (vazio, mas pronto para uso)
│   └── types/            # Definições de tipos (index.ts, env.d.ts)
├── App.tsx               # Componente raiz
├── .env                  # Variáveis de ambiente (IP do backend)
├── babel.config.js       # Configuração para react-native-dotenv
└── ... (outros arquivos do Expo)
```

## ⚠️ Observação Importante sobre o Login

No `src/contexts/AuthContext.tsx`, após o login bem-sucedido, o código simula a busca do usuário com um `userId` fixo (`const userId = 1;`).

```typescript
// src/contexts/AuthContext.tsx
// ...
const userId = 1; // ID SIMULADO. O usuário deve ajustar o backend para retornar o ID no login.
const userResponse = await api.get(\`/usuario/${userId}\`);
// ...
```

**Recomendação:** Para um sistema robusto, o endpoint de login do seu backend (`POST /auth/login`) deve retornar o ID do usuário (ou um token JWT que contenha o ID) para que o aplicativo possa buscar os dados corretos do usuário logado através do endpoint `GET /usuario/{id}`. O código atual funcionará apenas se o usuário logado tiver o ID `1` no banco de dados.
