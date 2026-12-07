# Cristian Portfolio Demo

Dark-luxury frontend restyle demo of [christian-daniel-jensen.com](https://christian-daniel-jensen.com).

Content is kept as published on the original site. This repo only changes presentation for demo/review.

## Run as containers with Podman Quadlet

The Podman pod runs the frontend, API, and PostgreSQL. The frontend serves the Vite-built static files on `127.0.0.1:5174`; the API is published on `127.0.0.1:8182`. Apache can reverse proxy public traffic to these local ports. The frontend container uses Node's built-in HTTP server; it does not install Nginx. The database volume persists across restarts and image updates.

Build the API and frontend images from the repository root:

```bash
podman build -t localhost/portfolio-api:latest -f deploy/Containerfile.api .
podman build -t localhost/portfolio-web:latest -f deploy/Containerfile.web .
```

Configure Apache to proxy `/api/` to `http://127.0.0.1:8182/` and other requests to `http://127.0.0.1:5174/`. The API proxy target omits `/api/` so Apache strips that prefix when forwarding requests.

Prepare the user service configuration and credentials:

```bash
mkdir -p ~/.config/portfolio ~/.config/containers/systemd
cp deploy/portfolio.env.example ~/.config/portfolio/portfolio.env
chmod 600 ~/.config/portfolio/portfolio.env
```

Edit `~/.config/portfolio/portfolio.env` and set unique long passwords. `DATABASE_URL` must use the same database password as `POSTGRES_PASSWORD`. For HTTPS behind Apache, set `COOKIE_SECURE=true` so the admin session cookie is only sent over HTTPS.

Install and start the Quadlet units:

```bash
cp deploy/quadlet/* ~/.config/containers/systemd/
systemctl --user daemon-reload
systemctl --user start portfolio-web.service
```

On startup, the API creates any missing tables, seeds initial content, and creates the first admin account. If you already have a running API image that predates automatic setup, initialize its database once:

```bash
sudo podman exec portfolio-api node dist/setup.js
```

The admin credentials in the environment file are used only when the first account is created. If you changed them after setup and can no longer log in, rebuild and restart the API, then reset the stored account to the current environment values:

```bash
podman build -t localhost/portfolio-api:latest -f deploy/Containerfile.api .
systemctl --user restart portfolio-api.service
podman exec portfolio-api npm run reset-admin
```

This updates the single existing account and clears its active sessions. It stops if the database contains more than one user.

Open the site through its Apache virtual host. The admin desk is at `/admin`. To start the pod automatically at user login, enable lingering for your account with `loginctl enable-linger "$USER"`.

To update, rebuild both images and restart their services:

```bash
podman build -t localhost/portfolio-api:latest -f deploy/Containerfile.api .
podman build -t localhost/portfolio-web:latest -f deploy/Containerfile.web .
systemctl --user restart portfolio-api.service portfolio-web.service
```

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## GitHub Pages

Enable Pages on the `main` branch (root). Site will publish at:

`https://loneness-4ever.github.io/Cristian-portfolio-demo/`
