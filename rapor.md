* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: #f4f6f9;
  color: #1f2937;
  line-height: 1.6;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.container {
  width: 92%;
  max-width: 1080px;
  margin: 0 auto;
}

header {
  background: #1e3a8a;
  color: #ffffff;
  padding: 2rem 0;
  margin-bottom: 1.5rem;
}

header h1 {
  font-size: 1.6rem;
  margin-bottom: 0.4rem;
}

header p {
  font-size: 0.95rem;
  color: #dbeafe;
}

main {
  flex: 1;
}

.controls {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.controls input,
.controls select {
  padding: 0.7rem 0.9rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95rem;
  background: #ffffff;
}

.controls input {
  flex: 1;
  min-width: 240px;
}

.stats {
  font-size: 0.9rem;
  color: #4b5563;
  margin-bottom: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 1.2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.badge {
  align-self: flex-start;
  background: #e0e7ff;
  color: #1e40af;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}

.card h2 {
  font-size: 1.15rem;
  color: #0f172a;
}

.card p {
  font-size: 0.92rem;
  color: #334155;
}

.card code {
  display: block;
  background: #f1f5f9;
  color: #0f172a;
  padding: 0.45rem 0.6rem;
  border-radius: 6px;
  font-size: 0.82rem;
  margin-top: auto;
  overflow-x: auto;
}

footer {
  background: #0f172a;
  color: #94a3b8;
  text-align: center;
  padding: 1.2rem 0;
  font-size: 0.88rem;
}
