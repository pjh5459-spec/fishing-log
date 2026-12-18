export default function EmptyState({ message = '표시할 데이터가 없습니다.' }) {
  return <p style={{ color: '#777' }}>{message}</p>;
}