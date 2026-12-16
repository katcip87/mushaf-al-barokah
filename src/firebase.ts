import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

interface FirebaseClientConfig {
  projectId: string;
  appId: string;
  apiKey: string;
  authDomain: string;
  firestoreDatabaseId: string;
  storageBucket: string;
  messagingSenderId: string;
}

// Optional local fallback (present in AI Studio workspace, excluded from GitHub via .gitignore)
const localConfigModules = import.meta.glob<{ default?: Partial<FirebaseClientConfig> }>(
  '../firebase-applet-config.json',
  { eager: true },
);
const localConfig: Partial<FirebaseClientConfig> =
  Object.values(localConfigModules)[0]?.default ?? {};

const env = import.meta.env as Record<string, string | undefined>;

const firebaseConfig: FirebaseClientConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY?.trim() || localConfig.apiKey?.trim() || '',
  authDomain:
    env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ||
    localConfig.authDomain ||
    'mushafal-barokah.firebaseapp.com',
  projectId:
    env.VITE_FIREBASE_PROJECT_ID?.trim() ||
    localConfig.projectId ||
    'mushafal-barokah',
  storageBucket:
    env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ||
    localConfig.storageBucket ||
    'mushafal-barokah.firebasestorage.app',
  messagingSenderId:
    env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ||
    localConfig.messagingSenderId ||
    '311357616032',
  appId:
    env.VITE_FIREBASE_APP_ID?.trim() ||
    localConfig.appId ||
    '1:311357616032:web:d032f799d95982d4edbec5',
  firestoreDatabaseId:
    env.VITE_FIREBASE_DATABASE_ID?.trim() ||
    localConfig.firestoreDatabaseId ||
    'ai-studio-remixmushafalbar-72bd0c20-4f9b-48ae-841d-5c8b637f6458',
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey);
export const BOOTSTRAP_ADMIN_EMAIL = 'katcipdevelop@gmail.com';

const app = initializeApp(
  isFirebaseConfigured
    ? firebaseConfig
    : { ...firebaseConfig, apiKey: 'unconfigured-offline-mode' },
);

// CRITICAL: Always pass firebaseConfig.firestoreDatabaseId explicitly.
// Force long-polling to avoid 10-second WebChannel streaming stalls in preview iframes,
// mobile proxies, and Android WebView environments.
export const db = (() => {
  try {
    return initializeFirestore(
      app,
      { experimentalForceLongPolling: true },
      firebaseConfig.firestoreDatabaseId,
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
})();
export const auth = getAuth(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;

export async function testConnection(): Promise<void> {
  if (connectionTested || !isFirebaseConfigured) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();
