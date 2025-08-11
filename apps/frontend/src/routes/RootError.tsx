import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom';

export default function RootError() {
  const err = useRouteError();
  let title = '問題が発生しました';
  let message = 'しばらくしてから、もう一度お試しください。';

  if (isRouteErrorResponse(err)) {
    title = `${err.status} ${err.statusText}`;
    message = err.data || message;
  } else if (err instanceof Error) {
    message = err.message;
  }

  return (
    <div className="container">
      <h1 style={{marginTop:16}}>{title}</h1>
      <p className="note">{message}</p>
      <div style={{marginTop:12}}>
        <Link to="/" className="btn">ホームへ戻る</Link>
      </div>
    </div>
  );
}