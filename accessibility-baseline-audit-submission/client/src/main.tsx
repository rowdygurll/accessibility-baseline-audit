import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [status, setStatus] = React.useState('');
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <main id="main-content" tabIndex={-1}>
      <h1>Report an issue</h1>
      <p>Starter vertical slice for the accessibility audit project.</p>
      <form onSubmit={(event) => { event.preventDefault(); setStatus('Your example report has been received.'); }}>
        <label htmlFor="subject">Subject</label>
        <input id="subject" name="subject" required />
        <label htmlFor="details">Details</label>
        <textarea id="details" name="details" required />
        <button type="submit">Submit report</button>
        <p role="status" aria-live="polite">{status}</p>
      </form>
    </main>
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
