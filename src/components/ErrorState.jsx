export default function ErrorState({ message = '요청에 실패했습니다. 다시 시도하세요.' }) {
  return <p style={{ color: 'crimson' }}>{message}</p>;
}