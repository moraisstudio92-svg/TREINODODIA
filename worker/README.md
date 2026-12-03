# Servidor do Forja (Strava + foto)

O app instalado pelo GitHub usa este servidor para:
- **Strava:** conectar a conta e trazer os treinos do relógio (Garmin, Amazfit/Zepp e outros que enviam ao Strava) com tempo, distância, frequência cardíaca e calorias gastas.
- **Foto → calorias** (opcional): estimativa automática com o Claude.

Nenhuma chave fica no app. Cada aparelho guarda só um código de sessão aleatório.

## Configuração (uma vez)

### 1. Cloudflare (gratuito)
1. Crie uma conta em cloudflare.com.
2. **Workers & Pages → Create → Create Worker**, com o nome `forja`, e clique em **Deploy**.
3. **Edit code**: apague tudo, cole o arquivo `forja.js` e clique em **Deploy**.
4. **Storage & Databases → KV → Create** um namespace chamado `forja`.
5. No worker: **Settings → Bindings → Add → KV namespace**, com o nome da variável `FORJA_KV` e o namespace `forja`.
6. Anote o endereço do worker, por exemplo `https://forja.SEUNOME.workers.dev`.

### 2. Strava
1. Em strava.com/settings/api, crie o app:
   - Nome: **Forja Fitness**
   - Site: `https://moraisstudio92-svg.github.io/TREINODODIA/`
   - **Authorization Callback Domain:** o domínio do worker (ex.: `forja.SEUNOME.workers.dev`)
2. Anote o **Client ID** e o **Client Secret**.
3. Para mais de uma pessoa usar, faça o upgrade da capacidade de atletas no mesmo painel (o app começa com 1 atleta).

### 3. Segredos no worker
**Settings → Variables and Secrets → Add**, tipo **Secret**:
- `STRAVA_CLIENT_ID`
- `STRAVA_CLIENT_SECRET`
- `ANTHROPIC_API_KEY` (opcional, para a foto; a API da Anthropic é paga por uso)

### 4. Ligar no app
No `index.html`, coloque o endereço do worker em `CONFIG={apiBase:'https://forja.SEUNOME.workers.dev'}`.

## Rotas
- `GET /status`: o que está configurado
- `GET /strava/login?s=SESSAO` → Strava → `GET /strava/callback`
- `POST /strava/estado`, `POST /strava/atividades`, `POST /strava/sair` com o corpo `{ "s": SESSAO }`
- `POST /foto` com o corpo `{ "image": base64, "mediaType": "image/jpeg" }`

Os pedidos POST só são aceitos vindos de `https://moraisstudio92-svg.github.io`.
