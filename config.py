"""
Configuración de English Quest.

EN TU COMPU (Laragon): usa MySQL con usuario "root" SIN contraseña, en localhost:3306.
Si tu MySQL tiene contraseña, cambiala acá abajo (DB_PASSWORD).

EN EL HOSTING (Render + Aiven/TiDB, o Railway): no hace falta tocar este archivo.
Los datos se leen solos de las variables de entorno:
  - MYSQL_URL                 -> la conexión a la base MySQL (mysql://usuario:clave@host:puerto/base)
  - DB_SSL                    -> "1" para conectarse a MySQL con SSL (Aiven y TiDB lo piden).
                                 Si la URL trae "ssl-mode=REQUIRED" se activa solo.
  - SECRET_KEY                -> clave secreta para las sesiones
  - RENDER_EXTERNAL_URL       -> la dirección pública (la usa el QR); Render la pone sola
  - RAILWAY_PUBLIC_DOMAIN     -> lo mismo en Railway
  - PORT                      -> el puerto; el hosting lo pone solo
"""
import os
from urllib.parse import parse_qs, unquote, urlparse

# ---------------------------------------------------------------- MySQL en tu compu
DB_HOST = os.environ.get("EQ_DB_HOST") or os.environ.get("MYSQLHOST") or "localhost"
DB_PORT = int(os.environ.get("EQ_DB_PORT") or os.environ.get("MYSQLPORT") or 3306)
DB_USER = os.environ.get("EQ_DB_USER") or os.environ.get("MYSQLUSER") or "root"
DB_PASSWORD = os.environ.get("EQ_DB_PASSWORD") or os.environ.get("MYSQLPASSWORD") or ""
DB_NAME = os.environ.get("EQ_DB_NAME") or os.environ.get("MYSQLDATABASE") or "english_quest"
DB_SSL = os.environ.get("DB_SSL", "").strip().lower() in ("1", "true", "yes", "si", "sí")

# ---------------------------------------------------------------- MySQL en el hosting
# Si existe MYSQL_URL (formato mysql://usuario:clave@host:puerto/base), tiene prioridad.
_url = os.environ.get("MYSQL_URL") or os.environ.get("DATABASE_URL")
if _url and _url.startswith("mysql"):
    _u = urlparse(_url)
    DB_HOST = _u.hostname or DB_HOST
    DB_PORT = _u.port or DB_PORT
    DB_USER = unquote(_u.username or DB_USER)
    DB_PASSWORD = unquote(_u.password or "")
    DB_NAME = (_u.path or "").lstrip("/") or DB_NAME
    # Aiven entrega la URL con "?ssl-mode=REQUIRED": en ese caso usar SSL
    _q = {k.lower(): v[0].lower() for k, v in parse_qs(_u.query).items()}
    if _q.get("ssl-mode", _q.get("sslmode", "")) in ("required", "require", "verify_ca", "verify_identity"):
        DB_SSL = True

# ---------------------------------------------------------------- servidor
PORT = int(os.environ.get("PORT", 5000))
SECRET_KEY = os.environ.get("SECRET_KEY", "cambiar-esta-clave-english-quest-ies7")

# Dirección que va en el QR. Vacía = se detecta sola (IP del Wi-Fi en tu compu, dominio en el hosting).
PUBLIC_URL = os.environ.get("PUBLIC_URL", "")
if not PUBLIC_URL and os.environ.get("RENDER_EXTERNAL_URL"):
    PUBLIC_URL = os.environ["RENDER_EXTERNAL_URL"]
if not PUBLIC_URL and os.environ.get("RAILWAY_PUBLIC_DOMAIN"):
    PUBLIC_URL = "https://" + os.environ["RAILWAY_PUBLIC_DOMAIN"]
