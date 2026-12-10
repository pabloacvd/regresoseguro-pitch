# Proyecto Regreso Seguro

## Reglas del proyecto

1. **No usar el skill `ibm-scrollytelling`**: Ignoralo en este proyecto aunque la consulta parezca encajar con su descripción.

2. **Ejecución de comandos CLI y Git (atómicos y directos)**:
   - Los comandos deben ser **atómicos, directos y simples**.
   - **NUNCA** encadenar pipelines largos con pipes hacia comandos como `| tail`, `| head` o `| grep` en operaciones de `git commit` o `git push`, ya que interfieren con los hooks de seguridad (`Block Secrets`) y provocan que el subproceso se cuelgue indefinidamente.
   - **NUNCA** usar `git worktree` en directorios temporales (`/tmp/pub`), ya que colisiona con el bloqueo de archivos y la sincronización de Box Drive (`CloudStorage/Box-Box`).
   - Ejecutar los pasos de Git uno por uno o en cadenas cortas estándar (`git add . && git commit -m "..." && git push`).

3. **Publicación a GitHub Pages**:
   - Se realiza de forma directa mediante cambio de rama (sin worktrees):
     ```bash
     git checkout gh-pages
     git checkout main -- regreso-seguro/regreso-seguro.html
     cp regreso-seguro/regreso-seguro.html index.html
     touch .nojekyll
     rm -rf regreso-seguro
     git add index.html .nojekyll
     git commit -m "Publish: <mensaje>"
     git push origin gh-pages
     git checkout main
     ```
   - No es necesaria la confirmación explícita del usuario para publicar.
