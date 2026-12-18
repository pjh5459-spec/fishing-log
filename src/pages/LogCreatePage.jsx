import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function LogCreatePage() {
  const navigate = useNavigate();

  const [pointName, setPointName] = useState('');
  const [species, setSpecies] = useState('');
  const [fishingDate, setFishingDate] = useState('');
  const [memo, setMemo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const { error: insertError } = await supabase
      .from('fishing_logs')
      .insert([
        {
          point_name: pointName,
          species: species,
          fishing_date: fishingDate,
          memo: memo,
        },
      ]);

    setSubmitting(false);

    if (insertError) {
      setError('저장에 실패했습니다: ' + insertError.message);
      return;
    }

    // 저장이 끝나면 목록 화면으로 이동
    navigate('/logs');
  }

  return (
    <section style={{ maxWidth: '480px' }}>
      <h2>새 조행기 작성</h2>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
        <label>
          포인트 이름
          <input
            type="text"
            value={pointName}
            onChange={(e) => setPointName(e.target.value)}
            placeholder="예: 진해 행암방파제"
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
            placeholder="예: 볼락, 호래기"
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
            placeholder="채비, 물때, 조황 등을 기록하세요"
            rows={4}
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </label>

        {error && <p style={{ color: 'crimson', margin: 0 }}>{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          style={{ padding: '10px', cursor: 'pointer' }}
        >
          {submitting ? '저장 중...' : '저장하기'}
        </button>
      </form>
    </section>
  );
}