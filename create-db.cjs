const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'dist', 'data', 'docs.sqlite');
const db = new Database(dbPath);

// Create documents table
db.exec(`
  CREATE TABLE IF NOT EXISTS documents (
    id TEXT PRIMARY KEY,
    title TEXT,
    content TEXT,
    library_id TEXT,
    url TEXT
  );
`);

// Create FTS virtual table for full-text search
db.exec(`
  CREATE VIRTUAL TABLE IF NOT EXISTS documents_fts USING fts5(
    id,
    title,
    content,
    library_id,
    url,
    content_rowid=rowid
  );
`);

console.log('Database created successfully:', dbPath);
db.close();