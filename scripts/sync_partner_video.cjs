const admin = require('firebase-admin');
require('dotenv').config({ path: '.env.local' });

if (!admin.apps.length) {
  const privateKey = (process.env.FIREBASE_ADMIN_PRIVATE_KEY || process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n');
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL || process.env.FIREBASE_CLIENT_EMAIL;
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;

  if (privateKey && clientEmail && projectId) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  } else {
    console.error('Firebase credentials not set in env');
    process.exit(1);
  }
}

const db = admin.firestore();

async function updatePartnerVideo() {
  const ref = db.collection('partners').doc('edmentum-international');
  const doc = await ref.get();
  if (doc.exists) {
    await ref.update({
      videoUrl: 'https://www.youtube.com/watch?v=AsTC7l8taus',
      updatedAt: new Date().toISOString(),
    });
    console.log('Updated Firestore partners/edmentum-international with videoUrl');
  } else {
    console.log('Doc edmentum-international does not exist in partners, creating/setting it...');
    await ref.set({
      id: 'edmentum-international',
      name: 'Edmentum International & EdOptions Academy',
      videoUrl: 'https://www.youtube.com/watch?v=AsTC7l8taus',
      updatedAt: new Date().toISOString(),
    }, { merge: true });
    console.log('Set Firestore partners/edmentum-international with videoUrl');
  }
}

updatePartnerVideo().catch(console.error);
