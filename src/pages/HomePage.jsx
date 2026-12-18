import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section
      style={{
        maxWidth: '520px',
        padding: '32px 24px',
        border: '1px solid #ddd',
        borderRadius: '12px',
        backgroundColor: '#fafafa',
      }}
    >
      <h1 style={{ margin: '0 0 12px 0', fontSize: '26px' }}>나의 낚시일지</h1>
      <p style={{ margin: '0 0 24px 0', color: '#555', lineHeight: 1.6 }}>
        다녀온 포인트, 대상 어종, 날짜, 채비 메모를 차곡차곡 기록하고 언제든 다시 꺼내 보세요.
      </p>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Link to="/logs">
          <button
            type="button"
            style={{
              padding: '10px 18px',
              backgroundColor: '#1f6feb',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            조행기 보러가기
          </button>
        </Link>

        <Link to="/logs/new">
          <button
            type="button"
            style={{
              padding: '10px 18px',
              backgroundColor: '#fff',
              color: '#333',
              border: '1px solid #ccc',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            새 조행기 작성
          </button>
        </Link>
      </div>
    </section>
  );
}