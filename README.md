# Portal do Jovem Aprendiz - OSCEIA

Landing page moderna e responsiva para captação de jovens interessados no programa Jovem Aprendiz da OSCEIA (Obras Sociais do Centro Espírita Irmão Áureo).

## 🎯 Sobre o Projeto

Este portal foi desenvolvido para revolucionar a captação de jovens aprendizes, substituindo o processo manual e fragmentado por uma experiência digital moderna, gamificada e integrada ao CRM da OSCEIA.

### Problema Resolvido

- ❌ **Antes**: Formulário longo e único, alta taxa de abandono, processo manual (Mautic → Excel → Triagem manual)
- ✅ **Agora**: Formulário multi-etapa progressivo, experiência gamificada, integração automática com Twenty CRM via N8N

## ✨ Funcionalidades

### Landing Page
- 🎨 Design moderno seguindo a identidade visual OSCEIA (azul navy #0A1E3D, verde turquesa #00D9A3, laranja #FF9500)
- 📱 Totalmente responsivo (mobile-first)
- 🚀 Hero section com CTA destacado
- 💡 Seção de benefícios e diferenciais
- 💬 Depoimentos de jovens aprendizes
- 📊 Estatísticas de impacto (500+ jovens, 100+ empresas, 95% satisfação)

### Formulário Multi-Etapa
- **Etapa 1**: Dados pessoais (nome, email, telefone)
- **Etapa 2**: Endereço (CEP, cidade, estado, data de nascimento)
- **Etapa 3**: Escolaridade e experiência
- **Etapa 4**: Áreas de interesse e disponibilidade
- **Etapa 5**: Confirmação e revisão dos dados

### UX e Gamificação
- ✨ Animações suaves entre etapas (Framer Motion)
- 📊 Barra de progresso visual
- ✅ Validação em tempo real com feedback visual
- 🎯 Indicador de etapas com ícones
- 🔄 Navegação entre etapas (voltar/avançar)

### Integrações
- 🔗 Webhook N8N para envio automático de dados
- 📤 Envio progressivo (dados enviados a cada etapa concluída)
- 🗄️ Integração com Twenty CRM para gestão de leads

## 🛠️ Tecnologias Utilizadas

- **Framework**: React 19 + Vite
- **Estilização**: Tailwind CSS 4
- **Componentes UI**: shadcn/ui
- **Formulários**: React Hook Form + Zod (validação)
- **Animações**: Framer Motion
- **Ícones**: Lucide React
- **Gerenciador de Pacotes**: pnpm

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- pnpm instalado (`npm install -g pnpm`)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/osceiatech/portal-jovem-aprendiz.git

# Entre na pasta do projeto
cd portal-jovem-aprendiz

# Instale as dependências
pnpm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# Execute o projeto em modo de desenvolvimento
pnpm dev
```

O projeto estará disponível em `http://localhost:3000`

### Build para Produção

```bash
# Gerar build otimizado
pnpm build

# Visualizar build localmente
pnpm preview
```

## ⚙️ Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# URL do webhook N8N para envio dos dados do formulário
VITE_WEBHOOK_URL=https://seu-n8n.com/webhook/jovem-aprendiz

# Configurações da aplicação (opcional)
VITE_APP_TITLE=OSCEIA - Portal do Jovem Aprendiz
VITE_APP_LOGO=/logo-osceia.svg
```

### Integração com N8N e Twenty CRM

O formulário envia os dados para um webhook N8N que processa e encaminha para o Twenty CRM. Estrutura do payload:

```json
{
  "step": 1,
  "data": {
    "nome": "João Silva",
    "email": "joao@example.com",
    "telefone": "(62) 98555-0258",
    // ... outros campos conforme a etapa
  },
  "completed": false
}
```

Quando `completed: true`, significa que todas as etapas foram concluídas.

## 📁 Estrutura do Projeto

```
portal-jovem-aprendiz/
├── client/
│   ├── public/              # Arquivos estáticos
│   └── src/
│       ├── components/      # Componentes reutilizáveis
│       │   ├── ui/         # Componentes shadcn/ui
│       │   └── MultiStepForm.tsx
│       ├── pages/          # Páginas da aplicação
│       │   └── Home.tsx
│       ├── App.tsx         # Componente raiz
│       └── main.tsx        # Entry point
├── .env.example            # Exemplo de variáveis de ambiente
├── package.json
├── tailwind.config.ts
├── vite.config.ts
└── README.md
```

## 🎨 Identidade Visual

### Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Azul Navy | `#0A1E3D` | Background principal, header |
| Verde Turquesa | `#00D9A3` | Destaques, texto "Jovem Aprendiz" |
| Laranja | `#FF9500` | CTAs, botões, estatísticas |
| Bege/Creme | `#FAF8F3` | Backgrounds alternados |
| Branco | `#FFFFFF` | Texto sobre fundos escuros |

### Tipografia

- **Fonte Principal**: Inter (Google Fonts)
- **Títulos**: Font-weight 700 (Bold)
- **Corpo**: Font-weight 400 (Regular)

## 📊 Roadmap

### ✅ Fase 1 - MVP (Concluído)
- [x] Landing page com identidade OSCEIA
- [x] Formulário multi-etapa funcional
- [x] Validações em tempo real
- [x] Integração com webhook N8N
- [x] Design responsivo

### 🔄 Fase 2 - Melhorias (Em Planejamento)
- [ ] Salvamento automático do progresso (localStorage)
- [ ] Página de sucesso personalizada
- [ ] Tratamento de erros com retry automático
- [ ] Analytics e tracking de conversão
- [ ] Testes automatizados (Vitest + Testing Library)

### 🚀 Fase 3 - Portal Completo (Futuro)
- [ ] Área do candidato (login)
- [ ] Visualização de vagas disponíveis
- [ ] Sistema de matching candidato-vaga
- [ ] Dashboard para equipe OSCEIA
- [ ] Gamificação com "JobScore"

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto é de propriedade da OSCEIA (Obras Sociais do Centro Espírita Irmão Áureo).

## 📧 Contato

**OSCEIA - Obras Sociais do Centro Espírita Irmão Áureo**
- Website: [https://osceia.org.br](https://osceia.org.br)
- Email: contato@osceia.org.br
- Telefone: (62) 3260-0000
- Endereço: Goiânia - GO

---

Desenvolvido com ❤️ pela equipe OsceiaTech
