#!/usr/bin/env python3
"""Servidor local para las pruebas: sirve la raíz del proyecto en un puerto libre."""
import functools
import http.server
import os
import threading

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def arrancar():
    """Arranca http.server en un hilo (127.0.0.1, puerto libre) y devuelve la URL base."""
    manejador = functools.partial(http.server.SimpleHTTPRequestHandler, directory=RAIZ)
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), manejador)
    hilo = threading.Thread(target=httpd.serve_forever, daemon=True)
    hilo.start()
    return "http://127.0.0.1:%d" % httpd.server_address[1]
