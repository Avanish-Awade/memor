<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Environment and Tools Configuration

## Node.js & Tooling Environment
- **Node.js Path:** `C:\Users\Avanish\AppData\Local\nvm\v20.20.2`
- **Path Prepending Requirement:** Node/npm/npx are managed via NVM but are not globally selected on the host system yet. Always prepend the path to the process environment `PATH` when executing terminal/build commands locally:
  ```powershell
  $env:PATH = "C:\Users\Avanish\AppData\Local\nvm\v20.20.2;" + $env:PATH
  ```

## Supabase Configuration
- **Supabase credentials** are set up in [.env.local](file:///d:/MBA%20Projects/memor/.env.local).
- **Key naming convention:** Use `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as aliases for the public anon key.
