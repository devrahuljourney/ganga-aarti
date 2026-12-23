import { useState } from 'react';
import { api, session } from '../lib/api';
import Diya from '../site/components/Diya/Diya';

export default function Login({ onSuccess }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async event => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token } = await api.login(password);
      session.set(token);
      onSuccess();
    } catch (err) {
      setError(err.status === 429 ? 'Too many attempts. Try again in 15 minutes.' : err.status === 401 ? 'Wrong password.' : 'Server is not reachable.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login">
      <form className="login__card" onSubmit={submit}>
        <Diya className="login__diya" />
        <h1>Kashi Jyot Admin</h1>
        <p>Enquiries, photos, videos and website text.</p>
        <label className="a-field">
          <span>Password</span>
          <input type="password" value={password} onChange={event => setPassword(event.target.value)} autoFocus required />
        </label>
        {error && <p className="login__error">{error}</p>}
        <button className="a-btn a-btn--primary" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
