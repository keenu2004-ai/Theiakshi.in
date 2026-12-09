import http.server, os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist'))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=ROOT,**k)
    def do_GET(s):
        p=s.path.split('?')[0].split('#')[0]
        f=os.path.join(ROOT,p.lstrip('/'))
        for c in (f, f+'.html', os.path.join(f,'index.html')):
            if os.path.isfile(c) and os.path.abspath(c).startswith(ROOT):
                s.path='/'+os.path.relpath(c,ROOT); return super().do_GET()
        body=open(os.path.join(ROOT,'404.html'),'rb').read()
        s.send_response(404); s.send_header('Content-Type','text/html'); s.send_header('Content-Length',str(len(body))); s.end_headers(); s.wfile.write(body)
    def log_message(s,*a): pass
http.server.ThreadingHTTPServer(('127.0.0.1',4173),H).serve_forever()
