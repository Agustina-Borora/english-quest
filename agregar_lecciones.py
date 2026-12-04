"""
Ya no hace falta correrlo: la app agrega sola las lecciones nuevas al arrancar.
Queda por si querés hacerlo a mano:   python agregar_lecciones.py
"""
import db
from seed import apply_pending_updates

if __name__ == "__main__":
    db.init_db()
    apply_pending_updates()
    print("Listo.")
