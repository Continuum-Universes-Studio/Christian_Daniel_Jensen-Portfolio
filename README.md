# Cristian Portfolio Demo

Dark-luxury frontend restyle demo of [christian-daniel-jensen.com](https://christian-daniel-jensen.com).

Content is kept as published on the original site. This repo only changes presentation for demo/review.

## Run as containers with Podman Quadlet

The container setup runs the Vite-built site, API, and PostgreSQL in one Podman pod. The frontend and API images use openSUSE Tumbleweed; PostgreSQL uses its upstream image. The web service is published on `127.0.0.1:5174` and the API on `127.0.0.1:8182`, both for a host reverse proxy such as Apache. The database volume persists across restarts and image updates.

Build the two local images from the repository root:

```bash
podman build -t localhost/portfolio-api:latest -f deploy/Containerfile.api .
podman build -t localhost/portfolio-web:latest -f deploy/Containerfile.web .
```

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

On first run, initialize the schema and seed the default content:

```bash
podman exec portfolio-api node dist/setup.js
```

Open `http://localhost:5174`. The admin desk is at `/admin`. To start the pod automatically at user login, enable lingering for your account with `loginctl enable-linger "$USER"`.

To update, rebuild the images, then restart the web unit:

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
