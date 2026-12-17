// Run against the running local OpsDesk API. Creates and removes only its own test record.
import assert from 'node:assert/strict'

const base = 'http://localhost:5000/api'
let id
let passed = 0
async function request(path, status, options = {}) {
  const response = await fetch(base + path, {
    ...options, headers: { 'Content-Type': 'application/json', ...options.headers },
    signal: AbortSignal.timeout(15000),
  })
  assert.equal(response.status, status, path + ' returned unexpected status')
  const raw = await response.text()
  return raw ? JSON.parse(raw) : null
}
function pass(label) { passed++; console.log('PASS:', label) }
const title = 'Smoke test ' + Date.now()
try {
  await request('/health', 200)
  pass('Health API')
  const incident = await request('/incidents', 201, {
    method: 'POST', body: JSON.stringify({ title, description: 'Temporary API test record', priority: 'High', status: 'Open', assignee: 'Test' }),
  })
  id = incident._id
  assert.ok(id)
  assert.ok(incident.createdAt)
  pass('Create and timestamps')
  const fetched = await request('/incidents/' + id, 200)
  assert.equal(fetched.title, title)
  pass('Retrieve saved record')
  const list = await request('/incidents?search=' + encodeURIComponent(title) + '&priority=High&status=Open', 200)
  assert.ok(list.data.some(item => item._id === id))
  pass('Search and filters')
  const updated = await request('/incidents/' + id, 200, {
    method: 'PATCH', body: JSON.stringify({ status: 'Resolved' }),
  })
  assert.equal(updated.status, 'Resolved')
  const persisted = await request('/incidents/' + id, 200)
  assert.equal(persisted.status, 'Resolved')
  pass('Update and persistence')
  const stats = await request('/incidents/stats', 200)
  assert.ok(stats.total >= 1)
  assert.ok(stats.byStatus.Resolved.total >= 1)
  assert.ok(stats.byPriority.High >= 1)
  pass('Dashboard stats')
  await request('/incidents', 400, { method: 'POST', body: JSON.stringify({ title: 'A' }) })
  pass('Invalid title')
  await request('/incidents/invalid-id', 400)
  pass('Invalid ID')
  const deletion = await fetch(base + '/incidents/' + id, { method: 'DELETE', signal: AbortSignal.timeout(15000) })
  assert.ok([200, 204].includes(deletion.status), 'Unexpected delete status: ' + deletion.status)
  await request('/incidents/' + id, 404)
  id = null
  pass('Delete and confirm absent')
  console.log(`\n${passed} checks passed.`)
} catch (error) {
  console.error('FAIL:', error.message)
  process.exitCode = 1
} finally {
  if (id) {
    try {
      const result = await fetch(base + '/incidents/' + id, { method: 'DELETE', signal: AbortSignal.timeout(15000) })
      if (![200, 204, 404].includes(result.status)) console.error('Cleanup failed:', id)
    } catch { console.error('Cleanup failed:', id) }
  }
}
