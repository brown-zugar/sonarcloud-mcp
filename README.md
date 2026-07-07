# sonarcloud-mcp

Este proyecto implementa un MCP Server que se conecta a SonarCloud para obtener información de calidad de código y exponerla a través del protocolo MCP.

## Install the MCP Server in local development

1. Agregar la variable de ambiente `SONAR_CLOUD_PAT` con tu Personal Acces Token de SonarCloud:
   - Ejecutar `Win + R`, escribir `SystemPropertiesAdvanced` y presionar Enter.
   - En la pestaña **Opciones avanzadas**, hacer clic en **Variables de entorno**.
   - Agregar una nueva variable de usuario `SONAR_CLOUD_PAT` con el valor de tu token.
2. Abrir el workspace de VSCode.
3. Crear la carpeta `.vscode` (si no existe) y agregar el archivo `mcp.json` con el siguiente contenido:

   ```json
   {
     "servers": {
       "sonarcloud-hitss": {
         "type": "stdio",
         "command": "npx",
         "args": ["tsx", "sonarcloud-mcp/src/index.ts"]
       }
     }
   }
   ```

   Si el archivo `mcp.json` ya existe, agregar la entrada `"sonarcloud-hitss"` dentro de `servers`.
4. Ejecutar el MCP server desde VSCode.
5. Desde el chat en modo agent, ejecutar el prompt de consulta, por ejemplo:

   ```txt
   obten todos los issues de sonarCloud
   componente: global-hitss-showcase_bac-buro-backend-api
   organización: global-hitss-showcase

   crea un archivo markdown con el resultado en una tabla con los campos:
   key, type, severity, componente (Source Code), line, status, message,
   effort, impacts.softwarequality (Quality), impact serverity
   ```
6. Es posible que sea necesario reiniciar VSCode para que la variable de entorno `SONAR_CLOUD_PAT` sea reconocida por el MCP server.


## Setup the project

```sh
mkdir sonarcloud-mcp && cd sonarcloud-mcp
npm init -y
npm pkg set type=module
npm install @modelcontextprotocol/server zod tsx
mkdir src
```
> **type=module matters** — the SDK ships ES `modules` only. tsx runs TypeScript directly, so there is no build step.

## Run it
Start the server from the project root.

```node.js
npx tsx src/index.ts
```


## Call the tool

The MCP Inspector is a local web app for calling a server's tools directly — it launches the command you give it and connects over stdio.

```node.js
npx @modelcontextprotocol/inspector npx tsx src/index.ts
```
