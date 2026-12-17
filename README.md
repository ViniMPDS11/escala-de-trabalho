# Escala de Trabalho

Aplicação para consulta pessoal de escala e organização de registros de viagem.

## Estrutura atual

- `index.html`: estrutura da interface e identificadores usados pelo JavaScript.
- `assets/css/style.css`: tema responsivo, componentes e estados visuais.
- `assets/js/script.js`: regras de calendário, importação de PDF, persistência local/remota e registros de viagem.
- `assets/js/firebase-init.js`: inicialização do Firebase.

## Modelo de dados existente (mantido por compatibilidade)

Os documentos continuam nas coleções já utilizadas pela aplicação:

| Caminho Firestore | Conteúdo |
| --- | --- |
| `usuarios/{uid}/escala/{yyyy-MM-dd}` | Um registro diário de escala, identificado pela data. |
| `usuarios/{uid}/config/user` | Preferências pessoais de escala e horários. |
| `usuarios/{uid}/Prefix/{id}` | Registros de viagem. |

### Registro diário

Campos usados: `data`, `status` (`TRABALHO` ou `FOLGA`), `entrada`, `saida`, `local`, `sairCasa` e `arrumar`.

### Registro de viagem

Campos usados: `id`, `data`, `prefixo`, `tremId`, `estacaoInicial`, `horaInicio`, `estacaoFinal`, `horaFinal`, `observacao` e `criadoEm`.

## Persistência e sincronização

- O cache local é separado por UID quando há sessão autenticada.
- A escala é gravada primeiro no cache local para evitar perda imediata em conexões instáveis.
- Escritas remotas pendentes ficam em `escalaPendenciasSync` e exclusões pendentes em `escalaExclusoesPendentes`; ambas são reenviadas quando a escala é carregada novamente.
- A leitura remota é mesclada com pendências locais por data; uma pendência local não confirmada não é descartada por uma leitura remota.
- Falhas de rede mantêm o último cache disponível.
- Encerrar a sessão não apaga os caches persistidos. Os dados de outro UID não são carregados na sessão atual.

## Compatibilidade

Esta etapa preserva Firebase Auth compat, Firestore compat, nomes de coleções, IDs do HTML e formato dos registros existentes. Não há migração destrutiva de banco.

## Próximas etapas recomendadas

1. Criar regras do Firestore que restrinjam cada caminho a `request.auth.uid == uid`.
2. Adicionar testes automatizados para importação de PDF, virada de mês, horários próximos à meia-noite e conflitos de sincronização.
3. Planejar migração do script monolítico para módulos por domínio, após cobertura de testes.
4. Planejar migração para Firebase modular em uma alteração isolada, com validação dos dados reais.

> A aplicação é uma ferramenta pessoal de organização. Não substitui sistemas oficiais de circulação, comunicação ou registro operacional.
