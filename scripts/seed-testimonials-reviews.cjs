/**
 * Cập nhật 3 testimonial (Phụ huynh nói gì về EPath?) theo nội dung file
 * "C:\Users\npmin\Downloads\Review EP.docx".
 *
 * Review #1 – Chị Mai Tú Nghiêm
 *   Phụ huynh học sinh Nguyễn Khôi Nguyên và Nguyễn Uy Vũ
 * Review #2 – Chị Phạm Hồng Nhung
 *   Mẹ của học sinh Nguyễn Viết Thiên Ân
 * Review #3 – Chị Hồ Hoàng Yến
 *   Phụ huynh học sinh Nguyễn Đình Hải
 *
 * Script chỉ set nội dung + tên + vai trò, GIỮ NGUYÊN rating / isFeatured /
 * order / avatarUrl / isActive của doc hiện có (nếu có). Nếu doc chưa tồn tại
 * thì tạo mới với mặc định hợp lý.
 */
const admin = require('firebase-admin')
const dotenv = require('dotenv')
const path = require('path')

dotenv.config({ path: path.join(__dirname, '../.env.local') })

if (!admin.apps.length) {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = (process.env.FIREBASE_ADMIN_PRIVATE_KEY || '').replace(/\\n/g, '\n')
  if (projectId && clientEmail && privateKey) {
    admin.initializeApp({
      credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
    })
  } else {
    admin.initializeApp({ projectId })
  }
}

const db = admin.firestore()

const TESTIMONIALS = [
  {
    id: 'testimonial-nghiem',
    name: 'Chị Mai Tú Nghiêm',
    role: 'Phụ huynh học sinh Nguyễn Khôi Nguyên và Nguyễn Uy Vũ',
    content: {
      vi: 'Tiếng Anh trở thành chiếc cầu nối giúp con tiếp cận kiến thức, tiếp cận những người bạn mới và mở rộng cách nhìn của mình về thế giới. Xin cảm ơn EPath vì đã giúp con có thêm một cách để nhìn ra thế giới và đi được xa hơn trong tương lai.',
      en: 'English has become a bridge that helps my child reach knowledge, meet new friends and broaden the way they see the world. Thank you EPath for giving my child one more way to see the world and go further in the future.',
    },
    order: 0,
  },
  {
    id: 'testimonial-nhung',
    name: 'Chị Phạm Hồng Nhung',
    role: 'Mẹ của học sinh Nguyễn Viết Thiên Ân',
    content: {
      vi: 'Những giá trị mà EPath mang lại làm khơi gợi cho con mình sự hào hứng và chờ đợi để được tham gia lớp học cùng bạn bè. Ở EPath, các cô luôn luôn lắng nghe và tôn trọng ý kiến cá nhân của con, giúp con tự tin, thoải mái và tham gia các hoạt động học tập và khám phá tại trường.',
      en: 'The values that EPath brings have sparked my child’s excitement and eagerness to join classes with friends. At EPath, the teachers always listen and respect my child’s personal opinions, helping them feel confident, comfortable and engaged in classroom learning and exploration.',
    },
    order: 1,
  },
  {
    id: 'testimonial-yen',
    name: 'Chị Hồ Hoàng Yến',
    role: 'Phụ huynh học sinh Nguyễn Đình Hải',
    content: {
      vi: 'Điều mẹ vui nhất là được nhìn thấy con trưởng thành hơn từng ngày. Con biết tự làm những việc phù hợp với khả năng của mình, mạnh dạn hơn khi đứng trước mọi người và biết diễn đạt suy nghĩ, cảm xúc của bản thân.',
      en: 'What makes me happiest is watching my child grow more mature every day. They know how to do things that match their abilities, become more confident in front of others, and learn to express their own thoughts and feelings.',
    },
    order: 2,
  },
]

async function seed() {
  const col = db.collection('testimonials')
  const now = new Date().toISOString()

  for (const t of TESTIMONIALS) {
    const ref = col.doc(t.id)
    const snap = await ref.get()
    const existing = snap.exists ? snap.data() : {}

    await ref.set(
      {
        name: t.name,
        role: t.role,
        content: t.content,
        // Giữ nguyên các field không liên quan của doc cũ (nếu có)
        avatarUrl: existing.avatarUrl ?? '',
        rating: existing.rating ?? 5,
        isFeatured: existing.isFeatured ?? true,
        order: existing.order ?? t.order,
        isActive: existing.isActive ?? true,
        updatedAt: now,
      },
      { merge: true }
    )

    console.log(`   ✓ ${t.id}: ${t.name}`)
  }

  // Tắt các testimonial cũ không còn nằm trong danh sách mới
  const snap = await col.get()
  const keepIds = new Set(TESTIMONIALS.map((t) => t.id))
  for (const d of snap.docs) {
    if (!keepIds.has(d.id)) {
      await d.ref.set({ isActive: false, updatedAt: now }, { merge: true })
      console.log(`   - ${d.id}: da tat (isActive=false)`)
    }
  }
}

seed()
  .then(() => {
    console.log('✓ Hoan tat cap nhat testimonials.')
    process.exit(0)
  })
  .catch((err) => {
    console.error('✗ Loi:', err)
    process.exit(1)
  })
