'use client'

import { useState, useEffect, useRef } from 'react'

const LAUNCH_IN_DAYS = 3

export default function ComingSoon() {
  const [launchTime] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() + LAUNCH_IN_DAYS)
    return d.getTime()
  })
  const [timeLeft, setTimeLeft] = useState({
    days: LAUNCH_IN_DAYS,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [email, setEmail] = useState('')
  const [notifyStatus, setNotifyStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const tick = () => {
      const diff = launchTime - Date.now()
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        if (intervalRef.current) clearInterval(intervalRef.current)
        return
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }
    tick()
    intervalRef.current = setInterval(tick, 1000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [launchTime])

  const pad = (n: number) => String(n).padStart(2, '0')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setNotifyStatus('idle')
    // Mock sign-up: replace with a real endpoint when ready
    setTimeout(() => {
      setNotifyStatus('success')
    }, 700)
  }

  return (
    <div className="page">
      <div className="card">
        <div className="badge">Under Construction</div>
        <h1>WebPredictors is being built</h1>
        <p className="sub">
          We're putting the finishing touches on the experience. Hang tight — we launch in
        </p>
        <div className="countdown">
          <div className="flip">
            <span className="value">{pad(timeLeft.days)}</span>
            <span className="label">Days</span>
          </div>
          <div className="flip">
            <span className="value">{pad(timeLeft.hours)}</span>
            <span className="label">Hours</span>
          </div>
          <div className="flip">
            <span className="value">{pad(timeLeft.minutes)}</span>
            <span className="label">Minutes</span>
          </div>
          <div className="flip">
            <span className="value">{pad(timeLeft.seconds)}</span>
            <span className="label">Seconds</span>
          </div>
        </div>
        <form className="form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span>Be the first to know</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn">
              Notify Me
            </button>
          </label>
          {notifyStatus === 'success' && (
            <p className="msg success">Thanks! We'll let you know when we go live.</p>
          )}
          {notifyStatus === 'error' && (
            <p className="msg error">Something went wrong. Please try again.</p>
          )}
        </form>
      </div>
      <style jsx>{`
        :global(html, body) {
          margin: 0;
          height: 100%;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }
        .page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #334155 100%);
          color: #f8fafc;
          padding: 24px;
          box-sizing: border-box;
        }
        .card {
          width: 100%;
          max-width: 480px;
          padding: 48px 32px;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          text-align: center;
          animation: fadeIn 0.8s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #fbbf24;
          padding: 6px 14px;
          border: 1px solid rgba(251, 191, 36, 0.35);
          border-radius: 999px;
          margin-bottom: 20px;
        }
        h1 {
          margin: 0 0 12px;
          font-size: 30px;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.2;
        }
        .sub {
          margin: 0 0 32px;
          font-size: 16px;
          color: #cbd5e1;
          line-height: 1.5;
        }
        .countdown {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 36px;
        }
        .flip {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .value {
          font-variant-numeric: tabular-nums;
          font-size: 36px;
          font-weight: 800;
          line-height: 1;
          color: #fff;
          text-shadow: 0 0 20px rgba(251, 191, 36, 0.35);
        }
        .label {
          margin-top: 4px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #94a3b8;
        }
        .form {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .field {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
        }
        .field span {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #94a3b8;
        }
        .field input {
          width: 100%;
          padding: 12px 16px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(0, 0, 0, 0.35);
          color: #f8fafc;
          font-size: 15px;
          outline: none;
          box-sizing: border-box;
        }
        .field input::placeholder {
          color: #64748b;
        }
        .field input:focus {
          border-color: #fbbf24;
          box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.2);
        }
        .btn {
          width: 100%;
          margin-top: 6px;
          padding: 12px 16px;
          border: none;
          border-radius: 10px;
          background: #fbbf24;
          color: #111827;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.15s, filter 0.2s;
        }
        .btn:active { transform: scale(0.98); }
        .btn:hover { filter: brightness(1.1); }
        .msg {
          margin: 0;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.04em;
        }
        .msg.success { color: #4ade80; }
        .msg.error { color: #f87171; }
      `}</style>
    </div>
  )
}