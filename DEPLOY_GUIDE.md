# IS5312 在线学习网站部署说明

本项目为纯静态网站（无需任何后端服务或数据库，Python 内核通过浏览器 Pyodide WebAssembly 本地运行），所有资源路径均为相对路径，可直接部署到 **GitHub Pages** 或任意 **私人服务器（Nginx / Caddy / Apache / 宝塔面板）**。

---

## 方式一：部署到 GitHub Pages（免费、约 2 分钟）

1. 在 GitHub 新建一个公开仓库（例如 `is5312-study`）。
2. 将压缩包解压后的**全部文件与 `resources/` 目录**（包含 `.nojekyll`）直接推送到仓库的 `main` 分支根目录：
   ```bash
   git init
   git add .
   git commit -m "Deploy IS5312 study site"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
   > 完整版约 54 MB，单文件最大约 17 MB，完全符合 GitHub 单文件 ≤ 100 MB 与 GitHub Pages ≤ 1 GB 的限制。
3. 打开仓库的 **Settings → Pages**：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main` / `/ (root)` → 点击 **Save**
4. 等待 1–2 分钟，即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问（也可在同页面绑定自定义域名并勾选 **Enforce HTTPS**）。

---

## 方式二：部署到私人服务器（Nginx / 宝塔面板 / Caddy）

1. 将压缩包解压到服务器静态目录，例如 `/var/www/is5312/`。
2. Nginx 极简配置示例：
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/is5312;
       index index.html;

       location / {
           try_files $uri $uri/ =404;
       }
   }
   ```
3. 重载 Nginx 即可（推荐配 HTTPS 证书，浏览器剪贴板一键复制和缓存体验更佳）。
