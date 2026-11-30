const admin = require('firebase-admin');
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');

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

// Load the compiled default programs or extract from lib/default-programs.ts
const content = fs.readFileSync('lib/default-programs.ts', 'utf-8');

// Parse DEFAULT_PROGRAMS array
async function sync() {
  // We can evaluate or import
  // Since it's typescript, let's write a small node script or ts-node or evaluate objects
  // Or write out the clean array:
  const progBlocks = content.split("id: 'default-program-");
  console.log(`Found ${progBlocks.length - 1} programs in lib/default-programs.ts`);

  const batch = db.batch();
  const programsRef = db.collection('programs');

  // First fetch existing
  const existingSnap = await programsRef.get();
  console.log(`Existing in Firestore: ${existingSnap.docs.length} docs`);

  for (let i = 1; i < progBlocks.length; i++) {
    const b = progBlocks[i];
    const id = b.split("',")[0].trim();
    const slugMatch = b.match(/slug:\s*'([^']+)'/);
    const levelMatch = b.match(/level:\s*'([^']+)'/);
    const viTitleMatch = b.match(/title:\s*\{[\s\S]*?vi:\s*'([^']+)'/);
    const enTitleMatch = b.match(/title:\s*\{[\s\S]*?en:\s*'([^']+)'/);
    const viShortMatch = b.match(/shortDescription:\s*\{[\s\S]*?vi:\s*'([^']+)'/);
    const enShortMatch = b.match(/shortDescription:\s*\{[\s\S]*?en:\s*'([^']+)'/);
    const orderMatch = b.match(/order:\s*(\d+)/);
    const ageMatch = b.match(/ageRange:\s*'([^']+)'/);
    const imgMatch = b.match(/imageUrl:\s*'([^']+)'/);

    if (!slugMatch || !viTitleMatch) {
      console.warn(`Could not parse block for id: ${id}`);
      continue;
    }

    const slug = slugMatch[1];
    const level = levelMatch ? levelMatch[1] : 'high';
    const title = {
      vi: viTitleMatch[1],
      en: enTitleMatch ? enTitleMatch[1] : viTitleMatch[1],
    };
    const shortDescription = {
      vi: viShortMatch ? viShortMatch[1] : '',
      en: enShortMatch ? enShortMatch[1] : '',
    };
    const order = orderMatch ? parseInt(orderMatch[1], 10) : i - 1;
    const ageRange = ageMatch ? ageMatch[1] : '';
    const imageUrl = imgMatch ? imgMatch[1] : '/images/programs/program-kindy.jpg';

    // Extract content
    const contentViMatch = b.match(/content:\s*\{[\s\S]*?vi:\s*'([\s\S]*?)',\s*en:\s*'([\s\S]*?)',\s*\}/);
    const content = {
      vi: contentViMatch ? contentViMatch[1] : '',
      en: contentViMatch ? contentViMatch[2] : '',
    };

    const docRef = programsRef.doc(slug);
    batch.set(docRef, {
      id: slug,
      slug,
      level,
      title,
      shortDescription,
      content,
      ageRange,
      order,
      imageUrl,
      objectives: [],
      highlights: [],
      isActive: true,
      status: 'PUBLISHED',
      updatedAt: new Date().toISOString(),
    }, { merge: true });

    console.log(`Queued batch for program: ${slug} [level: ${level}] - ${title.vi}`);
  }

  await batch.commit();
  console.log('Successfully committed all programs to Firestore!');
}

sync().catch(console.error);
