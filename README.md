# ABJ Informática — Site Institucional

## Como abrir no VS Code

### Opção 1 — Workspace (recomendado)
1. Descompacte o ZIP
2. Dê **duplo clique** no arquivo `ABJ-Informatica.code-workspace`
3. O VS Code abre já configurado com todas as extensões

### Opção 2 — Abrir pasta
1. Abra o VS Code
2. **File → Open Folder** → selecione a pasta `abj-final`
3. Clique em **"Install All"** quando aparecer a notificação de extensões

### Visualizar o site em tempo real
1. Com o projeto aberto, clique em **Go Live** no canto inferior direito
2. O site abre no navegador e atualiza automaticamente ao salvar

---

## Estrutura do Projeto

```
abj-final/
│
├── ABJ-Informatica.code-workspace  ← Abre direto no VS Code
│
├── index.html          ← Página principal (HTML)
│
├── css/
│   └── style.css       ← Todos os estilos e animações
│
├── js/
│   └── main.js         ← Scripts: WhatsApp, menu, contadores, animações
│
├── assets/
│   ├── logo.png               ← Logo com fundo transparente
│   ├── Contrato_Comodato.pdf  ← Abre ao clicar em "Comodato" no menu
│   └── Contrato_SCM.pdf       ← Abre ao clicar em "SCM" no menu
│
└── .vscode/
    ├── settings.json    ← Configurações do editor
    └── extensions.json  ← Extensões recomendadas
```

---

## Extensões instaladas automaticamente

| Extensão | Função |
|---|---|
| **Live Server** | Ver o site ao vivo enquanto edita |
| **Prettier** | Formatar código automaticamente |
| **Auto Rename Tag** | Renomeia tag de fechamento junto |
| **Path Intellisense** | Autocomplete de caminhos |
| **HTML CSS Support** | Autocomplete de classes CSS |
| **CSS Peek** | Ver CSS de uma classe sem sair do HTML |

---

## Onde alterar cada coisa

| O que alterar | Arquivo | O que buscar |
|---|---|---|
| Textos e conteúdo | `index.html` | Seção correspondente |
| Planos e preços | `index.html` | `id="planos"` |
| Endereço / CEP | `index.html` | `Praça Santa Cruz` |
| Cores e fontes | `css/style.css` | `:root {` |
| WhatsApp (número) | `js/main.js` | `5544988398471` |
| Formulário | `js/main.js` | `enviarWhatsApp()` |
| Contratos (PDF) | `assets/` | Substituir os arquivos PDF |

---

## Como publicar no Netlify

1. Acesse **https://netlify.com** e faça login
2. Arraste a pasta `abj-final` inteira para o painel
3. Aguarde o deploy (menos de 1 minuto)
4. Seu site estará no ar com link público

---

## Contato da Empresa

- **WhatsApp:** (44) 98839-8471
- **E-mail:** contato@abjinformatica.com.br
- **Instagram:** @abjinformatica
- **Endereço:** Praça Santa Cruz, 180 — Centro, São Jorge do Ivaí - PR, 87190-200
