import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

export default function LogEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pointName, setPointName] = useState('');
  const [species, setSpecies] = useState('');
  const [fishingDate, setFishingDate] = useState('');
  const [memo, setMemo] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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
        setPointName(data.point_name ?? '');
        setSpecies(data.species ?? '');
        setFishingDate(data.fishing_date ?? '');
        setMemo(data.memo ?? '');
      }

      setLoading(false);
    }

    fetchLog();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const { error: updateError } = await supabase
      .from('fishing_logs')
      .update({
        point_name: pointName,
        species: species,
        fishing_date: fishingDate,
        memo: memo,
      })
      .eq('id', id);

    setSubmitting(false);

    if (updateError) {
      setError('수정에 실패했습니다: ' + updateError.message);
      return;
    }

    navigate(`/logs/${id}`);
  }

  if (loading) return <Loading message="기존 조행기를 불러오는 중입니다..." />;
  if (error && !pointName) return <ErrorState message={error} />;

  return (
    <section style={{ maxWidth: '480px' }}>
      <h2>조행기 수정</h2>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
        <label>
          포인트 이름
          <input
            type="text"
            value={pointName}
            onChange={(e) => setPointName(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </label>

        <label>
          어종
          <input
            type="text"
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </label>

        <label>
          출조 날짜
          <input
            type="date"
            value={fishingDate}
            onChange={(e) => setFishingDate(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </label>

        <label>
          메모
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            rows={4}
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </label>

        {error && <p style={{ color: 'crimson', margin: 0 }}>{error}</p>}

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="submit"
            disabled={submitting}
            style={{ padding: '10px 16px', cursor: 'pointer' }}
          >
            {submitting ? '저장 중...' : '수정 완료'}
          </button>

          <Link to={`/logs/${id}`}>
            <button type="button" style={{ padding: '10px 16px', cursor: 'pointer' }}>
              취소
            </button>
          </Link>
        </div>
      </form>
    </section>
  );
}