from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
import webbrowser


ROOT = Path(__file__).resolve().parent
ADDRESS = "127.0.0.1"
PORT = 8765


class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)


def main():
    try:
        server = ThreadingHTTPServer((ADDRESS, PORT), AppHandler)
    except OSError as error:
        raise SystemExit(
            f"Não foi possível iniciar o Fullmark Hub na porta {PORT}. "
            "Feche outra instância e tente novamente."
        ) from error

    url = f"http://{ADDRESS}:{PORT}/index.html"
    print(f"Fullmark Hub disponível em {url}")
    print("Mantenha esta janela aberta enquanto usa o aplicativo. Pressione Ctrl+C para encerrar.")
    threading.Timer(0.7, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor do Fullmark Hub encerrado.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
