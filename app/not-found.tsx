import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 900, color: '#1E3570', marginBottom: '0.5rem' }}>404</h1>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#20242B', marginBottom: '1rem' }}>Không tìm thấy trang</h2>
      <p style={{ color: '#5C6069', marginBottom: '2rem' }}>Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.</p>
      <Link
        href="/vi"
        style={{ padding: '0.625rem 1.25rem', borderRadius: '0.5rem', backgroundColor: '#1E3570', color: '#fff', textDecoration: 'none', fontWeight: 600 }}
      >
        Về trang chủ
      </Link>
    </div>
  )
}
