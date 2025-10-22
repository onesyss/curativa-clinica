# 🎛️ Painel Administrativo - Curativa Clínica

Sistema completo de gerenciamento de conteúdo para o website da Curativa Clínica.

## 🚀 Acesso ao Painel

**URL:** `http://localhost:3000/admin`

## 📋 Funcionalidades

### 🏠 **Hero Section**
- ✅ Editar título principal
- ✅ Modificar subtítulo
- ✅ Upload de imagens (principal e secundária)
- ✅ Preview em tempo real

### 🛠️ **Serviços**
- ✅ Gerenciar título e descrição da seção
- ✅ Adicionar/editar/remover tratamentos
- ✅ Upload de imagens para cada serviço
- ✅ Definir preços e descrições

### 👥 **Quem Somos**
- ✅ Editar informações da clínica
- ✅ Gerenciar história da empresa
- ✅ Adicionar/editar membros da equipe
- ✅ Upload de fotos da equipe

### 📱 **Instagram**
- ✅ Gerenciar posts em destaque
- ✅ Editar títulos e descrições
- ✅ Upload de imagens dos posts
- ✅ Configurar links do Instagram

### 📞 **Contato**
- ✅ Editar informações de contato
- ✅ Gerenciar unidades (Belém, Abaetetuba, Cametá, Barcarena)
- ✅ Atualizar endereços e telefones
- ✅ Configurar email de contato

### 🔗 **Redes Sociais**
- ✅ Configurar link do Instagram
- ✅ Definir número do WhatsApp
- ✅ Adicionar Facebook (opcional)

## 🎨 **Sistema de Upload de Imagens**

### **Formatos Suportados:**
- PNG, JPG, GIF
- Tamanho máximo: 10MB

### **Proporções:**
- **Landscape**: Para imagens principais (16:9)
- **Square**: Para avatares e ícones (1:1)
- **Portrait**: Para fotos de equipe (3:4)

### **Funcionalidades:**
- ✅ Drag & Drop
- ✅ Preview instantâneo
- ✅ Remoção de imagens
- ✅ Validação de formato

## 💾 **Sistema de Persistência**

### **Armazenamento:**
- ✅ LocalStorage do navegador
- ✅ Dados salvos automaticamente
- ✅ Backup automático

### **Estrutura de Dados:**
```typescript
interface SiteContent {
  hero: { title, subtitle, mainImage, secondaryImage }
  services: { title, description, treatments[] }
  about: { title, description, history, team[] }
  videos: { title, description, posts[] }
  contact: { title, description, phone, email, units[] }
  social: { instagram, whatsapp, facebook? }
}
```

## 🔧 **Como Usar**

### **1. Editar Conteúdo:**
1. Acesse `/admin`
2. Selecione a seção desejada no menu lateral
3. Edite os campos necessários
4. Clique em "Salvar"

### **2. Upload de Imagens:**
1. Clique na área de upload
2. Selecione uma imagem ou arraste e solte
3. A imagem será processada automaticamente
4. Salve as alterações

### **3. Gerenciar Serviços:**
1. Vá para a seção "Serviços"
2. Edite informações existentes
3. Adicione novos tratamentos
4. Configure preços e descrições

### **4. Atualizar Equipe:**
1. Acesse "Quem Somos"
2. Edite informações dos membros
3. Faça upload de novas fotos
4. Salve as alterações

## 📱 **Responsividade**

O painel administrativo é totalmente responsivo:
- ✅ **Desktop**: Layout completo com sidebar
- ✅ **Tablet**: Layout adaptado
- ✅ **Mobile**: Interface otimizada para touch

## 🔒 **Segurança**

### **Recursos de Segurança:**
- ✅ Validação de tipos de arquivo
- ✅ Limite de tamanho de upload
- ✅ Sanitização de dados
- ✅ Backup automático

## 🚀 **Deploy**

### **Para Produção:**
1. Configure um banco de dados real
2. Implemente autenticação
3. Configure CDN para imagens
4. Configure backup automático

### **Melhorias Futuras:**
- 🔄 Integração com banco de dados
- 🔐 Sistema de autenticação
- 📊 Analytics de uso
- 🔄 Sincronização em tempo real
- 📱 App mobile para admin

## 🆘 **Suporte**

### **Problemas Comuns:**

**Q: As imagens não carregam?**
A: Verifique se o formato é PNG/JPG e o tamanho < 10MB

**Q: As alterações não são salvas?**
A: Verifique se o LocalStorage está habilitado no navegador

**Q: O painel não carrega?**
A: Verifique se está acessando `/admin` corretamente

### **Contato Técnico:**
- **Email**: suporte@curativaclinica.com
- **WhatsApp**: (91) 99999-9999

---

**Curativa Clínica** - Sistema de Gerenciamento de Conteúdo v1.0
