// HTTPS static file server + WebRTC signaling relay, combined into one
// process so the phone (sender) and Quest (receiver) only need one URL/port
// between them. WebRTC's getUserMedia and WebXR both require a secure
// context, hence HTTPS even for local-network use -- reuses the same
// self-signed cert.pem/key.pem gen-cert.sh already produces.
import fs from 'node:fs';
import https from 'node:https';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 8443;

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.glb': 'model/gltf-binary',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
};

const server = https.createServer(
  {
    cert: fs.readFileSync(path.join(__dirname, 'cert.pem')),
    key: fs.readFileSync(path.join(__dirname, 'key.pem')),
  },
  (req, res) => {
    const urlPath = req.url === '/' ? '/index.html' : req.url.split('?')[0];
    const filePath = path.join(__dirname, decodeURIComponent(urlPath));
    if (!filePath.startsWith(__dirname)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      res.end(data);
    });
  }
);

// --- WebRTC signaling relay ---
// Rooms are just a shared code typed on both the phone and the Quest.
// This server never sees video/audio -- it only relays SDP offers/answers
// and ICE candidates so the two devices can establish a direct WebRTC
// connection. Two peers max per room (phone = sender, Quest = receiver);
// anything sent by one peer is relayed verbatim to the other.
const rooms = new Map(); // room code -> Set<WebSocket>

const wss = new WebSocketServer({ server, path: '/signal' });

wss.on('connection', (ws) => {
  let room = null;

  ws.on('message', (raw) => {
    let message;
    try {
      message = JSON.parse(raw.toString());
    } catch {
      return;
    }

    if (message.type === 'join') {
      room = message.room;
      if (!rooms.has(room)) rooms.set(room, new Set());
      const peers = rooms.get(room);
      if (peers.size >= 2) {
        ws.send(JSON.stringify({ type: 'room-full' }));
        return;
      }
      peers.add(ws);
      ws.send(JSON.stringify({ type: 'joined', peerCount: peers.size }));
      // The peer that was already waiting only learns the room just filled
      // up via this broadcast -- its own earlier 'joined' reply is a stale
      // snapshot from when it was alone, so it can't be the only signal
      // that triggers making an offer.
      for (const peer of peers) {
        if (peer !== ws && peer.readyState === ws.OPEN) {
          peer.send(JSON.stringify({ type: 'peer-joined', peerCount: peers.size }));
        }
      }
      return;
    }

    if (!room || !rooms.has(room)) return;
    for (const peer of rooms.get(room)) {
      if (peer !== ws && peer.readyState === ws.OPEN) peer.send(raw.toString());
    }
  });

  ws.on('close', () => {
    if (room && rooms.has(room)) {
      rooms.get(room).delete(ws);
      if (rooms.get(room).size === 0) rooms.delete(room);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Hologram demo (static + signaling) serving at https://0.0.0.0:${PORT}`);
});
