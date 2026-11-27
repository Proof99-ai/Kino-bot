'use client';

import { useCallback, useEffect, useState } from 'react';
import styles from './JokeGenerator.module.css';

type Joke = {
  setup: string;
  punchline: string;
};

export default function JokeGenerator() {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJoke = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke', {
        signal,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('The joke service is unavailable right now.');

      const result: unknown = await response.json();
      if (
        typeof result !== 'object' || result === null ||
        !('setup' in result) || typeof result.setup !== 'string' ||
        !('punchline' in result) || typeof result.punchline !== 'string'
      ) {
        throw new Error('The joke service returned an unexpected response.');
      }

      setJoke({ setup: result.setup, punchline: result.punchline });
    } catch (cause) {
      if (cause instanceof Error && cause.name === 'AbortError') return;
      setError(cause instanceof Error ? cause.message : 'Could not load a joke. Please try again.');
      setJoke(null);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchJoke(controller.signal);
    return () => controller.abort();
  }, [fetchJoke]);

  return (
    <section className={styles.panel} aria-labelledby="joke-title">
      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}><span /> A MOMENT OF LEVITY</div>
          <h2 id="joke-title">The daily-ish giggle</h2>
        </div>
        <span className={styles.jokeIcon} aria-hidden="true">✳</span>
      </div>

      <div className={styles.content} aria-live="polite" aria-busy={loading}>
        {loading ? (
          <p className={styles.message}>Finding a good one<span className={styles.loadingDots}>…</span></p>
        ) : error ? (
          <p className={styles.error} role="alert">{error}</p>
        ) : joke ? (
          <>
            <p className={styles.setup}>{joke.setup}</p>
            <p className={styles.punchline}>{joke.punchline}</p>
          </>
        ) : null}
      </div>

      <div className={styles.actions}>
        <span className={styles.source}>Powered by Official Joke API</span>
        <button className={styles.button} onClick={() => void fetchJoke()} disabled={loading}>
          <span aria-hidden="true">↻</span> {loading ? 'Loading…' : 'Another joke'}
        </button>
      </div>
    </section>
  );
}
