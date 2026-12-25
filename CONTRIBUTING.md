# Contribuindo com o MusicHub

1. Crie uma branch para sua alteração.
2. Mantenha a interface mobile-first e o tema Deep Blue.
3. Não adicione cifras, letras, tablaturas, gravações ou materiais protegidos sem autorização.
4. Teste no Chrome Android e em um navegador desktop.
5. Abra um Pull Request descrevendo o que mudou e como testar.

Para mudanças grandes, abra uma Issue antes de começar.


## Verificação local

Com Node.js 22 ou superior, execute:

```bash
node scripts/check-app.mjs
```

O mesmo teste roda automaticamente no GitHub Actions em cada push e Pull Request para `main`.
