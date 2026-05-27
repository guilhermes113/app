# PRD - Sistema de Gestão de Escola de Música

## Original Problem Statement
Sistema web simples, interno e funcional para a gestão de uma escola de música.
Stack: Flask (backend) + SQLite + React (frontend) com tema escuro/roxo meia-noite.

## Architecture
- **Backend**: Flask + asgiref (WsgiToAsgi wrapper para uvicorn) + SQLite
- **Frontend**: React + Tailwind + Phosphor Icons + Sonner (toasts)
- **Auth**: JWT (bcrypt + PyJWT) com 2 perfis: admin e teacher
- **Database**: SQLite com 8 tabelas relacionais

## User Personas
1. **Coordenador (Admin)**: Gerencia toda a escola - turmas, professores, alunos
2. **Professor**: Acesso restrito às suas turmas - aulas, chamada, anotações

## Core Requirements
### Admin
- CRUD de Professores (criar, listar, excluir, registrar ausência)
- CRUD de Alunos (criar, listar, excluir)
- CRUD de Turmas (criar, atualizar, excluir, atribuir professor)
- Matricular alunos em turmas
- Dashboard com métricas globais

### Professor
- Visualizar turmas atribuídas
- Visualizar alunos das suas turmas
- Agendar aulas
- Fazer chamada (presente/ausente)
- Adicionar anotações sobre alunos
- Dashboard com métricas pessoais

## Implementation Status (2026-05-27)

### Implementado ✅
- [x] Backend Flask + SQLite com 8 tabelas
- [x] Schema SQL completo com relacionamentos
- [x] Autenticação JWT (bcrypt + PyJWT)
- [x] Endpoints Admin completos (CRUD + matrículas)
- [x] Endpoints Professor completos (turmas, aulas, chamada, anotações)
- [x] Dashboard com métricas role-based
- [x] Seed data: 1 coordenador + 2 professores + 3 alunos + 2 turmas
- [x] Frontend React com 7 páginas (Login, Dashboard, Teachers, Students, Classes, MyClasses, Sessions)
- [x] Tema dark/midnight purple seguindo design guidelines
- [x] Sidebar role-based (menus diferentes por perfil)
- [x] ProtectedRoute com verificação de role
- [x] Toasts com Sonner para feedback
- [x] data-testid em todos os elementos interativos
- [x] Testing agent: Backend 100% (28/28) + Frontend 100%

## Test Credentials
Ver `/app/memory/test_credentials.md`
- Admin: coordenador@escola.com / admin123
- Maria Silva: maria.silva@escola.com / prof123
- João Santos: joao.santos@escola.com / prof123

## Prioritized Backlog (P0/P1/P2)

### P1 - Melhorias de Segurança
- [ ] Verificação de ownership em mark_attendance (professor só marca presença em suas turmas)
- [ ] Verificação de ownership em add_student_note (professor só anota sobre alunos das suas turmas)
- [ ] JWT_SECRET obrigatório via env (não hardcoded)
- [ ] Rate limiting/brute force protection em /api/auth/login

### P2 - Funcionalidades Avançadas
- [ ] Página de visualização de histórico de presença
- [ ] Página de visualização de anotações por aluno
- [ ] Registrar ausências de professores via UI
- [ ] Gráficos no dashboard (recharts)
- [ ] Exportar relatórios em PDF
- [ ] Notificações de aulas próximas
- [ ] Edição inline de turmas/alunos (não só criar/deletar)
- [ ] Página específica de detalhes do aluno

### P2 - Refatorações
- [ ] Dividir server.py em blueprints (auth, admin, teacher, dashboard)
- [ ] Substituir inline styles por classes Tailwind
- [ ] Adicionar testes unitários no frontend

## Next Tasks
1. Implementar melhorias de segurança P1
2. Adicionar gráficos no dashboard
3. Implementar visualizações de histórico (presença + anotações)
