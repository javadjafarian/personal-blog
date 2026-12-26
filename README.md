# Personal Website & Blog

A Persian (RTL) personal website built with Django: online résumé, Markdown blog and contact form.

**Live demo:** https://javadshah.pythonanywhere.com

> وب‌سایت شخصی فارسی با جنگو، شامل رزومه، وبلاگ و فرم تماس.

## Features

- Résumé landing page with light and dark themes and a mobile-friendly layout
- Blog written in Markdown, with syntax highlighting and Jalali (Persian) dates
- Draft / published posts and pagination
- Contact form with server-side validation and a honeypot against spam
- Content management through the Django admin
- Automated tests for the blog and contact apps

## Tech stack

Python · Django 6.1 · SQLite · HTML / CSS / JavaScript · Markdown · Pygments · django-jalali-suite · django-madval

## Project structure

```
config/      settings and root URLs
blog/        posts: model, views, admin, tests
contact/     contact form: model, form, views, tests
templates/   HTML templates (all extend base.html)
assets/      CSS, JavaScript and images
```

## Run locally

Requires Python 3.12 or newer.

```bash
git clone https://github.com/javadjafarian/personal-blog.git
cd personal-blog
python -m venv venv
venv\Scripts\activate        # Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Open http://127.0.0.1:8000 for the site and http://127.0.0.1:8000/admin to write posts.

## Tests

```bash
python manage.py test
```

## Production settings

No configuration is needed for local development. On a server, set these environment variables:

| Variable | Description |
|---|---|
| `DJANGO_DEBUG` | `0` |
| `DJANGO_SECRET_KEY` | a long random secret |
| `DJANGO_ALLOWED_HOSTS` | your domain, comma separated |
| `DATABASE_URL` | optional; defaults to SQLite |

Then run `python manage.py collectstatic`.

## Author

**Javad Jafarian** · [GitHub](https://github.com/javadjafarian) · [Telegram](https://t.me/javadmsn)
