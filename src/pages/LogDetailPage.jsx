import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

export default function LogDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [log, setLog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchLog() {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('fishing_logs')
        .select('*')
        .eq('id', id)
        .single();

      if (fetchError) {
        setError('조행기를 불러오지 못했습니다: ' + fetchError.message);
      } else {
        setLog(data);
      }

      setLoading(false);
    }

    fetchLog();
  }, [id]);

  async function handleDelete() {
    const ok = window.confirm('정말 이 조행기를 삭제할까요?');
    if (!ok) return;

    const { error: deleteError } = await supabase
      .from('fishing_logs')
      .delete()
      .eq('id', id);

    if (deleteError) {
      setError('삭제에 실패했습니다: ' + deleteError.message);
      return;
    }

    // 삭제가 끝나면 목록 화면으로 이동
    navigate('/logs');
  }

  if (loading) return <Loading message="조행기를 불러오는 중입니다..." />;
  if (error) return <ErrorState message={error} />;
  if (!log) return <ErrorState message="해당 조행기를 찾을 수 없습니다." />;

  return (
    <section style={{ maxWidth: '520px' }}>
      <h2>{log.point_name}</h2>
      <p style={{ color: '#555' }}>
        어종: {log.species} | 날짜: {log.fishing_date}
      </p>

      <div
        style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '16px',
          marginTop: '16px',
          whiteSpace: 'pre-wrap',
        }}
      >
        {log.memo || '작성된 메모가 없습니다.'}
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
        <Link to="/logs">
          <button type="button" style={{ padding: '8px 14px', cursor: 'pointer' }}>
            목록으로
          </button>
        </Link>

        <Link to={`/logs/${log.id}/edit`}>
          <button type="button" style={{ padding: '8px 14px', cursor: 'pointer' }}>
            수정하기
          </button>
        </Link>

        <button
          type="button"
          onClick={handleDelete}
          style={{ padding: '8px 14px', cursor: 'pointer', color: 'crimson' }}
        >
          삭제하기
        </button>
      </div>
    </section>
  );
}