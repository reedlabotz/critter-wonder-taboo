import Peer, { type DataConnection } from 'peerjs';
import type { PeerMessage } from '../types';

const PEER_PREFIX = 'cwt-taboo-';

export function generateRoomCode(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

export interface PeerSession {
  send: (msg: PeerMessage) => void;
  close: () => void;
}

export function startHostSession(
  code: string,
  callbacks: {
    onReady: () => void;
    onJudgeConnected: () => void;
    onJudgeDisconnected: () => void;
    onMessage: (msg: PeerMessage) => void;
    onError: (err: string) => void;
  }
): PeerSession {
  const peer = new Peer(`${PEER_PREFIX}${code}`);
  let activeConn: DataConnection | null = null;

  peer.on('open', () => {
    callbacks.onReady();
  });

  peer.on('connection', (conn) => {
    if (activeConn && activeConn.open) {
      activeConn.close();
    }
    activeConn = conn;

    conn.on('open', () => {
      callbacks.onJudgeConnected();
    });

    conn.on('data', (data) => {
      if (data && typeof data === 'object' && 'type' in data) {
        callbacks.onMessage(data as PeerMessage);
      }
    });

    conn.on('close', () => {
      if (activeConn === conn) {
        activeConn = null;
        callbacks.onJudgeDisconnected();
      }
    });
  });

  peer.on('error', (err) => {
    callbacks.onError(err.message || 'Connection error');
  });

  return {
    send: (msg) => {
      if (activeConn && activeConn.open) {
        activeConn.send(msg);
      }
    },
    close: () => {
      activeConn?.close();
      peer.destroy();
    }
  };
}

export function joinJudgeSession(
  code: string,
  callbacks: {
    onConnected: () => void;
    onDisconnected: () => void;
    onMessage: (msg: PeerMessage) => void;
    onError: (err: string) => void;
  }
): PeerSession {
  const peer = new Peer();
  let conn: DataConnection | null = null;

  peer.on('open', () => {
    conn = peer.connect(`${PEER_PREFIX}${code.trim()}`, { reliable: true });

    conn.on('open', () => {
      callbacks.onConnected();
    });

    conn.on('data', (data) => {
      if (data && typeof data === 'object' && 'type' in data) {
        callbacks.onMessage(data as PeerMessage);
      }
    });

    conn.on('close', () => {
      callbacks.onDisconnected();
    });

    conn.on('error', (err) => {
      callbacks.onError(err.message || 'Could not reach host');
    });
  });

  peer.on('error', (err) => {
    callbacks.onError(err.message || 'Could not connect to host');
  });

  return {
    send: (msg) => {
      if (conn && conn.open) {
        conn.send(msg);
      }
    },
    close: () => {
      conn?.close();
      peer.destroy();
    }
  };
}
