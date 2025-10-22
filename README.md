# Curativa Clínica - Website de Estética

Um website moderno e elegante para a Curativa Clínica, desenvolvido com React, Next.js e Tailwind CSS.

## 🚀 Características

- **Design Responsivo**: Otimizado para desktop, tablet e mobile
- **Imagens de Alta Qualidade**: Galeria de imagens impressionantes para divulgação
- **Integração com Redes Sociais**: Links diretos para Instagram e YouTube
- **Seção de Vídeos**: Exibição de vídeos do Instagram e YouTube
- **Formulário de Contato**: Integração com WhatsApp
- **Animações Suaves**: Transições e efeitos visuais elegantes
- **SEO Otimizado**: Meta tags e estrutura otimizada para buscadores

## 🛠️ Tecnologias Utilizadas

- **Next.js 14**: Framework React com App Router
- **TypeScript**: Tipagem estática para JavaScript
- **Tailwind CSS**: Framework CSS utilitário
- **Lucide React**: Ícones modernos e elegantes
- **Framer Motion**: Animações avançadas

## 📱 Seções do Website

### 1. **Hero Section**
- Imagens em carrossel com transições suaves
- Call-to-action principal
- Estatísticas da clínica
- Galeria de imagens em grid

### 2. **Serviços**
- Tratamentos faciais, corporais e estética avançada
- Galeria de resultados
- Preços e informações detalhadas
- Sistema de abas interativo

### 3. **Quem Somos**
- História da clínica
- Missão e valores
- Equipe profissional
- Depoimentos de clientes

### 4. **Vídeos**
- Integração com Instagram e YouTube
- Player de vídeos responsivo
- Seção de lives e transmissões
- Links para redes sociais

### 5. **Contato**
- Formulário de agendamento
- Informações de contato
- Links para WhatsApp e Instagram
- Mapa e horários de funcionamento

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação

1. **Clone o repositório** (se aplicável)
2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Execute o projeto em modo de desenvolvimento**:
   ```bash
   npm run dev
   ```

4. **Acesse no navegador**:
   ```
   http://localhost:3000
   ```

### Scripts Disponíveis

- `npm run dev` - Executa o projeto em modo de desenvolvimento
- `npm run build` - Gera a versão de produção
- `npm run start` - Executa a versão de produção
- `npm run lint` - Executa o linter ESLint

## 🎨 Personalização

### Cores
As cores principais podem ser alteradas no arquivo `tailwind.config.js`:
- **Primary**: Rosa/Magenta (#ec4899)
- **Secondary**: Azul (#0ea5e9)

### Imagens
Substitua as URLs das imagens nos componentes pelos seus próprios assets:
- Hero Section: `src/components/HeroSection.tsx`
- Serviços: `src/components/ServicesSection.tsx`
- Galeria: Componentes individuais

### Conteúdo
- **Textos**: Edite diretamente nos componentes
- **Links**: Atualize URLs do Instagram, WhatsApp, etc.
- **Informações de Contato**: Modifique em `ContactSection.tsx` e `Footer.tsx`

## 📱 Responsividade

O website foi desenvolvido com mobile-first approach:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Configurações Adicionais

### Meta Tags
Configure as meta tags em `src/app/layout.tsx`:
- Título da página
- Descrição
- Palavras-chave
- Open Graph (Facebook)
- Twitter Cards

### Analytics
Para adicionar Google Analytics ou outras ferramentas:
1. Crie um arquivo `src/lib/analytics.ts`
2. Importe e configure no `layout.tsx`

### SEO
- URLs amigáveis configuradas
- Meta tags otimizadas
- Estrutura semântica HTML5
- Imagens com alt text

## 📞 Suporte

Para dúvidas ou suporte técnico, entre em contato:
- **Email**: contato@curativaclinica.com
- **WhatsApp**: (11) 99999-9999
- **Instagram**: @curativaclinica

## 📄 Licença

Este projeto foi desenvolvido exclusivamente para a Curativa Clínica.

---

**Curativa Clínica** - Transformando sua beleza natural com tecnologia e cuidado humanizado.
