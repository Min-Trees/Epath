'use client'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="vi">
      <body>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Đã có lỗi xảy ra</h2>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>Hệ thống đang được xử lý, vui lòng thử lại.</p>
          <button
            onClick={() => reset()}
            style={{ padding: '0.625rem 1.25rem', borderRadius: '0.5rem', backgroundColor: '#1E3570', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 600 }}
          >
            Thử lại
          </button>
        </div>
      </body>
    </html>
  )
}
