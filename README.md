## Instruções para clonar e executar a aplicação

### 1. Pré-requisitos

Antes de executar a aplicação, é necessário garantir que o sistema possui:

* Git
* Node.js (versão 18 ou superior) 
* `grpcurl` instalado
* Ligação à Internet (para acesso aos serviços gRPC)

### 2. Clonar o repositório

```
git clone https://github.com/FredJamisse/VotingSystem.git

cd voting-system/backend
```

### 3. Instalar dependências

<pre class="overflow-visible! px-0!" data-start="4446" data-end="4469"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span>npm install
</span></span></code></div></div></pre>

### 4. Executar a aplicação

<pre class="overflow-visible! px-0!" data-start="4505" data-end="4526"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span>npm start
</span></span></code></div></div></pre>

Após o arranque, a aplicação cliente ficará disponível em:

<pre class="overflow-visible! px-0!" data-start="4587" data-end="4616"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>http:</span><span>//localhost:3000</span><span>
</span></span></code></div></div></pre>

---

### 5. Funcionamento geral da aplicação

1. O utilizador introduz o número de Cartão de Cidadão.
2. A aplicação comunica com a **Autoridade de Registo (AR)** para obter a credencial de voto.
3. A lista de candidatos é obtida junto da **Autoridade de Votação (AV)**.
4. O utilizador seleciona um candidato e submete o voto com a credencial.
5. A aplicação permite consultar os resultados agregados da votação.

