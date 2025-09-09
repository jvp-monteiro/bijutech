# BIJUTECH - Site de Joias de Luxo

## Visão Geral

A BIJUTECH é um site de e-commerce de joias de luxo que apresenta coleções elegantes para o público moderno e sofisticado. O site apresenta um design clean e minimalista, com foco na estética de luxo, utilizando uma paleta de cores sofisticada em tons de dourado, platina, marfim e tons escuros. O site foi desenvolvido como um aplicativo front-end estático com design responsivo e interações fluidas com o usuário.

## Preferências do Usuário

Estilo de comunicação preferido: Linguagem simples e cotidiana.

## Arquitetura do Sistema

### Arquitetura Frontend
- **HTML/CSS/JavaScript estáticos**: Implementação frontend pura, sem frameworks
- **Design Responsivo**: Abordagem mobile-first com layouts adaptáveis
- **Estrutura baseada em componentes**: Classes CSS modulares e elementos HTML reutilizáveis
- **Aprimoramento progressivo**: A funcionalidade principal funciona sem JavaScript, aprimorada com recursos de JavaScript

### Sistema de Design
- **Tipografia**: Fonte Marcellus serif para títulos/marca, Lato sem serifa para o corpo do texto
- **Paleta de cores**: Foco em luxo, com tons dourado (#75601E), platina (#E5E4E2), marfim (#FAF8F3) e cinza escuro
- **Arquitetura CSS**: Propriedades CSS personalizadas para temas consistentes, convenções de nomenclatura no estilo BEM
- **Sistema de Layout**: Layout baseado em contêiner com restrições de largura máxima e preenchimento responsivo

### Componentes da Interface do Usuário
- **Cabeçalho Fixo**: Cabeçalho transparente que muda de aparência ao rolar a página
- **Navegação Mobile**: Menu de hambúrguer para dispositivos móveis com funcionalidade de alternância
- **Sistema de Ícones**: Ícones SVG para ações de navegação (pesquisa, conta, carrinho)
- **Sistema de Animação**: API Intersection Observer para animações baseadas em rolagem

### Funcionalidade JavaScript
- **Efeitos de Rolagem**: A transparência do cabeçalho muda com base na posição da rolagem
- **Menu Mobile**: Funcionalidade de alternância para navegação responsiva
- **Rolagem Suave**: Experiência de navegação aprimorada para links âncora
- **Observador de Animação**: Animações de revelação de produtos ao rolar a página usando o Observador de Interseção

### Otimizações de Desempenho
- **Carregamento de Fontes**: Pré-conecte-se ao Google Fonts para carregamento mais rápido de fontes
- **Redefinição de CSS**: Redefinição abrangente para consistência entre navegadores
- **Animações Suaves**: Transições CSS para experiência aprimorada do usuário
- **Acessibilidade**: Rótulos ARIA e estrutura HTML semântica

## Dependências Externas

### Fonte Serviços
- **Google Fonts**: Famílias de fontes Marcellus e Lato carregadas via CDN
- **Troca de Exibição de Fontes**: Estratégia de carregamento de fontes otimizada para melhor desempenho

### Sem Dependências de Backend
- Site estático, sem componentes do lado do servidor ou requisitos de banco de dados
- Sem sistema de autenticação ou gerenciamento de usuários
- Sem funcionalidade de processamento de pagamentos ou e-commerce (parece ser um protótipo de frontend)

### APIs do Navegador
- **API Intersection Observer**: Para animações baseadas em rolagem
- **Eventos de Rolagem**: Para gerenciamento de estado do cabeçalho
- **Manipulação de DOM**: JavaScript puro para elementos interativos

Observação: A implementação atual parece ser um protótipo de frontend ou demonstração de design. Para uma funcionalidade completa de e-commerce, seria necessária a integração com serviços de backend, sistemas de pagamento e gerenciamento de produtos.