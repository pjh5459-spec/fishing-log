import { Link } from 'react-router-dom';
import { useLogs } from '../hooks/useLogs';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function LogListPage() {
  const { logs, loading, error } = useLogs();

  if (loading) return <Loading message="조행기 목록을 불러오는 중입니다..." />;
  if (error) return <ErrorState message={error} />;
  if (logs.length === 0) return <EmptyState message="아직 등록된 조행기가 없습니다." />;

  return (
    <section>
      <h2>조행기 목록</h2>
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '12px' }}>
        {logs.map((log) => (
          <li
            key={log.id}
            style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px' }}
          >
            <Link to={`/logs/${log.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <h3 style={{ margin: '0 0 6px 0' }}>{log.point_name}</h3>
              <p style={{ margin: 0, color: '#555' }}>
                어종: {log.species} | 날짜: {log.fishing_date}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}