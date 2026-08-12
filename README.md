# Hologram Demo — Solve et Coagula MVP

Minimal WebXR passthrough hologram prototype for Meta Quest 3.

## Quick start

```bash
# Generate self-signed cert
bash gen-cert.sh

# Serve over HTTPS
npx serve -l 8443 --ssl-cert cert.pem --ssl-key key.pem

# OR with python
python3 -c "
import http.server, ssl
httpd = http.server.HTTPServer(('0.0.0.0', 8443),
    http.server.SimpleHTTPRequestHandler)
ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
ctx.load_cert_chain('cert.pem', 'key.pem')
httpd.socket = ctx.wrap_socket(httpd.socket, server_side=True)
print('Serving at https://0.0.0.0:8443')
httpd.serve_forever()
"
```

## Quest 3

1. Make sure Quest is on same LAN as host
2. Open **Quest Browser** to `https://<HOST-IP>:8443`
3. Accept the self-signed cert warning
4. Tap **Enter AR**
5. See the hologram in your room

## Next steps

- Replace placeholder with recorded video texture
- Add TRELLIS/GeneMAN 3D model pipeline
- Wire OpenRouter personality layer