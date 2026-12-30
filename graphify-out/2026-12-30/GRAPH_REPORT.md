# Graph Report - attendance  (2026-10-23)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 41 nodes · 63 edges · 10 communities (6 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bee88439`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- server.js
- server
- package.json
- dependencies
- scripts
- broadcastTo
- toCsv
- sortStudentsByEnrollment
- initDb
- startServer

## God Nodes (most connected - your core abstractions)
1. `server` - 12 edges
2. `authenticate()` - 4 edges
3. `authenticateAdmin()` - 4 edges
4. `send()` - 4 edges
5. `verifyToken()` - 3 edges
6. `broadcastTo()` - 3 edges
7. `getBuffer()` - 3 edges
8. `pushToBuffer()` - 3 edges
9. `toCsv()` - 3 edges
10. `sortStudentsByEnrollment()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `server` --calls--> `broadcastTo()`  [EXTRACTED]
  server.js → server.js  _Bridges community 5 → community 1_
- `server` --calls--> `toCsv()`  [EXTRACTED]
  server.js → server.js  _Bridges community 6 → community 1_
- `server` --calls--> `sortStudentsByEnrollment()`  [EXTRACTED]
  server.js → server.js  _Bridges community 7 → community 1_

## Import Cycles
- None detected.

## Communities (10 total, 4 thin omitted)

### Community 0 - "server.js"
Cohesion: 0.18
Nodes (6): clients, heartbeatInterval, pool, replayBuffers, STATIC_FILES, staticCache

### Community 1 - "server"
Cohesion: 0.31
Nodes (9): authenticate(), authenticateAdmin(), readBody(), safeFilename(), send(), server, signToken(), validateStudentFields() (+1 more)

### Community 2 - "package.json"
Cohesion: 0.50
Nodes (3): bcryptjs, jsonwebtoken, pg

### Community 3 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, bcryptjs, jsonwebtoken, pg

### Community 4 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, dev, start

### Community 5 - "broadcastTo"
Cohesion: 0.67
Nodes (3): broadcastTo(), getBuffer(), pushToBuffer()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Why does `bcryptjs` connect `package.json` to `server.js`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Why does `jsonwebtoken` connect `package.json` to `server.js`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._