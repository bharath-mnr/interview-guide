export const sqlTopics = [
  {
    id: '01',
    title: 'SQL Basics & Categories (DDL, DML, DCL, TCL)',
    tag: 'Foundation',
    tagColor: 'sky',
    table: {
      headers: ['Category', 'Full Name', 'Commands', 'Purpose'],
      rows: [
        ['DDL', 'Data Definition Language', 'CREATE, ALTER, DROP, TRUNCATE, RENAME', 'Define/modify schema structure'],
        ['DML', 'Data Manipulation Language', 'SELECT, INSERT, UPDATE, DELETE', 'Work with data'],
        ['DCL', 'Data Control Language', 'GRANT, REVOKE', 'Control permissions'],
        ['TCL', 'Transaction Control Language', 'COMMIT, ROLLBACK, SAVEPOINT', 'Manage transactions'],
      ]
    },
    note: 'DDL is auto-committed. DML can be rolled back (inside a transaction). TCL controls whether DML changes are permanent.'
  },
  {
    id: '03',
    title: 'DDL — CREATE, ALTER, DROP',
    tag: 'DDL',
    tagColor: 'violet',
    code: `-- CREATE TABLE
CREATE TABLE users (
  id         BIGSERIAL PRIMARY KEY,
  email      VARCHAR(255) NOT NULL UNIQUE,
  full_name  VARCHAR(100) NOT NULL,
  role       VARCHAR(20)  NOT NULL DEFAULT 'USER',
  active     BOOLEAN      NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP    NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP
);

-- ALTER TABLE — add, modify, drop columns
ALTER TABLE users ADD COLUMN phone VARCHAR(20);
ALTER TABLE users ALTER COLUMN full_name TYPE VARCHAR(200);
ALTER TABLE users DROP COLUMN phone;
ALTER TABLE users RENAME COLUMN full_name TO name;
ALTER TABLE users ADD CONSTRAINT chk_role CHECK (role IN ('USER','ADMIN','MOD'));

-- DROP
DROP TABLE IF EXISTS temp_users;
TRUNCATE TABLE sessions;           -- delete all rows, keep structure (faster than DELETE)
DROP TABLE users CASCADE;          -- drop with dependent objects

-- INDEXES
CREATE INDEX idx_users_email ON users(email);
CREATE UNIQUE INDEX idx_users_email_unique ON users(email);
CREATE INDEX idx_orders_user_date ON orders(user_id, created_at DESC);`
  },
  {
    id: '04',
    title: 'DML — INSERT, UPDATE, DELETE',
    tag: 'DML',
    tagColor: 'acid',
    code: `-- INSERT
INSERT INTO users (email, full_name, role) VALUES ('b@test.com', 'Bharath', 'ADMIN');

-- INSERT multiple rows
INSERT INTO products (name, price, stock) VALUES
  ('Laptop', 50000, 10),
  ('Phone',  20000, 25),
  ('Tablet', 30000, 15);

-- INSERT from SELECT
INSERT INTO archive_orders SELECT * FROM orders WHERE status = 'COMPLETED';

-- UPDATE
UPDATE users SET active = FALSE WHERE last_login < NOW() - INTERVAL '90 days';
UPDATE products SET price = price * 1.10 WHERE category = 'Electronics';

-- UPDATE with JOIN (PostgreSQL)
UPDATE orders o
SET status = 'SHIPPED'
FROM shipments s
WHERE o.id = s.order_id AND s.shipped_at IS NOT NULL;

-- DELETE
DELETE FROM sessions WHERE expires_at < NOW();
DELETE FROM users WHERE id = 5;
DELETE FROM orders WHERE user_id IN (SELECT id FROM users WHERE active = FALSE);

-- UPSERT (INSERT OR UPDATE) — PostgreSQL
INSERT INTO user_settings (user_id, theme) VALUES (1, 'dark')
ON CONFLICT (user_id) DO UPDATE SET theme = EXCLUDED.theme;`
  },
  {
    id: '05',
    title: 'SELECT — Core Query Structure',
    tag: 'DML',
    tagColor: 'acid',
    code: `-- Execution order (NOT writing order):
-- FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT

-- Basic SELECT
SELECT id, name, email FROM users WHERE active = TRUE ORDER BY name LIMIT 10 OFFSET 20;

-- DISTINCT
SELECT DISTINCT category FROM products;

-- Aliases
SELECT u.id, u.name AS user_name, o.total AS order_total
FROM users u JOIN orders o ON u.id = o.user_id;

-- CASE expression
SELECT name,
  CASE
    WHEN salary < 30000  THEN 'Junior'
    WHEN salary < 60000  THEN 'Mid'
    WHEN salary < 100000 THEN 'Senior'
    ELSE 'Staff'
  END AS level
FROM employees;

-- Conditional aggregation
SELECT
  COUNT(*) AS total,
  COUNT(CASE WHEN status = 'ACTIVE' THEN 1 END) AS active_count,
  SUM(CASE WHEN status = 'ACTIVE' THEN 1 ELSE 0 END) AS active_sum
FROM users;`
  },
  {
    id: '08',
    title: 'Aggregate Functions',
    tag: 'DML',
    tagColor: 'acid',
    code: `-- Common aggregate functions
SELECT
  COUNT(*)            AS total_orders,
  COUNT(DISTINCT user_id) AS unique_buyers,
  SUM(total)          AS revenue,
  AVG(total)          AS avg_order_value,
  MIN(total)          AS min_order,
  MAX(total)          AS max_order,
  ROUND(AVG(total),2) AS avg_rounded
FROM orders
WHERE status = 'COMPLETED';

-- COUNT(*) vs COUNT(column)
-- COUNT(*): counts all rows including NULLs
-- COUNT(column): counts only non-NULL values
SELECT COUNT(*) AS rows, COUNT(phone) AS with_phone FROM users;

-- STRING_AGG (aggregate strings)
SELECT user_id, STRING_AGG(product_name, ', ' ORDER BY product_name) AS bought
FROM order_items GROUP BY user_id;`,
    table: {
      headers: ['Function', 'Returns', 'NULL Handling'],
      rows: [
        ['COUNT(*)', 'All rows count', 'Includes NULLs'],
        ['COUNT(col)', 'Non-null values count', 'Ignores NULLs'],
        ['SUM(col)', 'Total', 'Ignores NULLs'],
        ['AVG(col)', 'Average', 'Ignores NULLs (not 0!)'],
        ['MIN/MAX', 'Smallest/Largest', 'Ignores NULLs'],
      ]
    }
  },
  {
    id: '09',
    title: 'GROUP BY & HAVING',
    tag: 'DML',
    tagColor: 'acid',
    code: `-- GROUP BY — group rows for aggregation
SELECT role, COUNT(*) AS count, AVG(salary) AS avg_salary
FROM employees
GROUP BY role
ORDER BY count DESC;

-- HAVING — filter GROUPS (like WHERE but for groups)
SELECT user_id, COUNT(*) AS order_count, SUM(total) AS total_spent
FROM orders
WHERE status = 'COMPLETED'               -- filters rows BEFORE grouping
GROUP BY user_id
HAVING COUNT(*) >= 5                     -- filters GROUPS after aggregation
   AND SUM(total) > 10000
ORDER BY total_spent DESC;

-- WHERE vs HAVING
-- WHERE: filters individual rows (before GROUP BY), can use any column
-- HAVING: filters groups (after GROUP BY), must use aggregate functions or GROUP BY columns

-- ROLLUP — subtotals
SELECT region, product, SUM(sales)
FROM sales_data
GROUP BY ROLLUP(region, product);       -- adds subtotals + grand total`,
    note: 'Common interview mistake: using WHERE with aggregate functions (SUM, COUNT, AVG). Always use HAVING for aggregates. WHERE runs before GROUP BY; HAVING runs after.'
  },
  {
    id: '10',
    title: 'JOINs — All Types with Diagrams',
    tag: 'Joins',
    tagColor: 'coral',
    code: `-- INNER JOIN — only matching rows from both tables
SELECT u.name, o.total
FROM users u
INNER JOIN orders o ON u.id = o.user_id;

-- LEFT JOIN — all rows from left, NULLs for non-matching right
SELECT u.name, COUNT(o.id) AS order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id   -- users with 0 orders included
GROUP BY u.id, u.name;

-- RIGHT JOIN — all rows from right, NULLs for non-matching left
SELECT u.name, o.total
FROM orders o
RIGHT JOIN users u ON o.user_id = u.id;  -- same as LEFT JOIN with tables swapped

-- FULL OUTER JOIN — all rows from both, NULLs where no match
SELECT u.name, o.total
FROM users u
FULL OUTER JOIN orders o ON u.id = o.user_id;

-- SELF JOIN — join table with itself
SELECT e.name AS employee, m.name AS manager
FROM employees e
JOIN employees m ON e.manager_id = m.id;

-- CROSS JOIN — cartesian product (every row x every row)
SELECT s.size, c.color FROM sizes s CROSS JOIN colors c;

-- Multiple JOINs
SELECT u.name, p.name AS product, oi.quantity
FROM users u
JOIN orders o    ON u.id      = o.user_id
JOIN order_items oi ON o.id  = oi.order_id
JOIN products p  ON oi.product_id = p.id
WHERE o.status = 'COMPLETED';`,
    table: {
      headers: ['JOIN Type', 'Returns', 'Use When'],
      rows: [
        ['INNER JOIN', 'Only matched rows', 'Both sides must match'],
        ['LEFT JOIN', 'All left + matched right (NULL if no match)', 'Keep all left rows'],
        ['RIGHT JOIN', 'All right + matched left (NULL if no match)', 'Keep all right rows'],
        ['FULL OUTER', 'All rows from both, NULLs where no match', 'Need complete picture'],
        ['SELF JOIN', 'Same table joined to itself', 'Hierarchical data (org chart)'],
        ['CROSS JOIN', 'Cartesian product', 'All combinations'],
      ]
    }
  },
  {
    id: '11',
    title: 'Subqueries & Nested Queries',
    tag: 'Advanced',
    tagColor: 'violet',
    code: `-- Subquery in WHERE
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);  -- scalar subquery

-- Subquery in IN
SELECT name FROM users
WHERE id IN (SELECT user_id FROM orders WHERE total > 10000);

-- NOT IN (careful with NULLs!)
SELECT name FROM users
WHERE id NOT IN (SELECT user_id FROM orders WHERE user_id IS NOT NULL);

-- Correlated subquery — references outer query (slow, runs per row)
SELECT e.name, e.salary
FROM employees e
WHERE e.salary > (SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id);

-- EXISTS (faster than IN for large datasets)
SELECT name FROM users u
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id AND o.total > 5000);

-- Subquery in FROM (derived table)
SELECT dept, avg_sal
FROM (
  SELECT dept_id AS dept, AVG(salary) AS avg_sal
  FROM employees GROUP BY dept_id
) dept_averages
WHERE avg_sal > 50000;

-- Subquery in SELECT
SELECT name,
  (SELECT COUNT(*) FROM orders WHERE user_id = u.id) AS order_count
FROM users u;`,
    note: 'EXISTS vs IN: EXISTS stops at first match (efficient). IN evaluates all. NOT IN fails silently with NULLs — prefer NOT EXISTS.'
  },
  {
    id: '15',
    title: 'NULL Handling — IS NULL, COALESCE, NULLIF',
    tag: 'Core',
    tagColor: 'acid',
    code: `-- IS NULL / IS NOT NULL (never use = NULL)
SELECT * FROM users WHERE phone IS NULL;
SELECT * FROM users WHERE phone IS NOT NULL;

-- COALESCE — return first non-NULL value
SELECT name, COALESCE(phone, 'N/A') AS phone FROM users;
SELECT COALESCE(discount, 0) + price AS final_price FROM products;
SELECT COALESCE(first_name, last_name, email, 'Unknown') AS display_name FROM users;

-- NULLIF — return NULL if two values are equal (prevents divide by zero)
SELECT total / NULLIF(quantity, 0) AS avg_price FROM order_items;
-- If quantity = 0, NULLIF returns NULL → division returns NULL (no error)

-- IFNULL (MySQL) / ISNULL (SQL Server) — equivalent to COALESCE for 2 values
SELECT IFNULL(phone, 'N/A') FROM users;  -- MySQL

-- NVL (Oracle)
SELECT NVL(commission, 0) FROM employees;  -- Oracle

-- NULL in aggregates
SELECT AVG(salary) FROM employees;  -- NULLs ignored in AVG
SELECT SUM(salary) FROM employees;  -- NULLs ignored in SUM
SELECT COUNT(*) FROM employees;     -- counts all including NULLs
SELECT COUNT(salary) FROM employees;-- counts only non-NULL salaries`,
    note: 'NULL comparison rule: NULL = NULL → NULL (not TRUE!). Always use IS NULL, never = NULL. NULL in any arithmetic = NULL.'
  },
  {
    id: '17',
    title: 'Indexes — Types & Usage',
    tag: 'Performance',
    tagColor: 'violet',
    code: `-- B-Tree (default) — balanced tree, for =, <, >, BETWEEN, ORDER BY
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_orders_user ON orders(user_id);

-- Composite index — column ORDER matters!
CREATE INDEX idx_orders_user_date ON orders(user_id, created_at DESC);
-- Useful for: WHERE user_id = 1 ORDER BY created_at DESC
-- NOT useful for: WHERE created_at > '2026-01-01' (doesn't start with user_id)

-- Unique index
CREATE UNIQUE INDEX idx_users_email_unique ON users(email);

-- Partial index — index only subset of rows
CREATE INDEX idx_active_users ON users(email) WHERE active = TRUE;

-- Covering index — includes extra columns to avoid table lookup
CREATE INDEX idx_orders_covering ON orders(user_id) INCLUDE (total, status);

-- Check index usage with EXPLAIN
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'b@test.com';`,
    table: {
      headers: ['Index Type', 'Best For', 'Notes'],
      rows: [
        ['B-Tree', 'Equality, range, ORDER BY', 'Default. Works for most cases.'],
        ['Hash', 'Equality only (=)', 'Faster than B-tree for pure equality'],
        ['GIN', 'JSONB, full-text search, arrays', 'PostgreSQL specific'],
        ['GiST', 'Geometric data, full-text', 'PostgreSQL specific'],
        ['Composite', 'Multi-column queries', 'Column order matters — left prefix rule'],
        ['Partial', 'Indexed subset of rows', 'Smaller, faster for filtered queries'],
      ]
    },
    note: 'Index trade-off: speeds up SELECT but slows INSERT/UPDATE/DELETE (index must be updated). Over-indexing is a common mistake. Add indexes for columns in WHERE, JOIN, ORDER BY on large tables.'
  },
  {
    id: '21',
    title: 'Transactions & ACID',
    tag: 'Advanced',
    tagColor: 'violet',
    code: `-- Transaction block
BEGIN;
  UPDATE accounts SET balance = balance - 1000 WHERE id = 1;  -- debit
  UPDATE accounts SET balance = balance + 1000 WHERE id = 2;  -- credit
COMMIT;

-- With error handling
BEGIN;
  UPDATE accounts SET balance = balance - 1000 WHERE id = 1;
  -- If error occurs:
ROLLBACK;

-- SAVEPOINT — partial rollback
BEGIN;
  INSERT INTO orders VALUES (1, 'NEW');
  SAVEPOINT order_created;
  INSERT INTO order_items VALUES (1, 100, 2);
  -- Error: item not found
  ROLLBACK TO SAVEPOINT order_created; -- only undo items
  COMMIT; -- keeps the order`,
    table: {
      headers: ['ACID Property', 'Meaning', 'Example'],
      rows: [
        ['Atomicity', 'All or nothing — no partial transactions', 'Transfer either debits AND credits, or neither'],
        ['Consistency', 'DB moves from one valid state to another', 'Account balance can\'t go negative'],
        ['Isolation', 'Concurrent transactions don\'t interfere', 'Two users booking last seat — only one succeeds'],
        ['Durability', 'Committed data survives crashes', 'Transaction data written to persistent storage'],
      ]
    },
    note: 'Isolation levels: READ UNCOMMITTED (dirty reads possible) → READ COMMITTED → REPEATABLE READ → SERIALIZABLE (strictest). Higher isolation = less concurrency but more consistency.'
  },
  {
    id: '22',
    title: 'Normalization — 1NF to BCNF',
    tag: 'Design',
    tagColor: 'coral',
    table: {
      headers: ['Normal Form', 'Rule', 'Violation Example', 'Fix'],
      rows: [
        ['1NF', 'Atomic values, no repeating groups, primary key', 'phone = "9999,8888" in one cell', 'Separate phone table'],
        ['2NF', '1NF + no partial dependency (non-key depends on whole PK)', 'order_item table: product_name depends on product_id only', 'Move to products table'],
        ['3NF', '2NF + no transitive dependency (non-key depends on non-key)', 'dept_name depends on dept_id, not employee PK', 'Separate departments table'],
        ['BCNF', '3NF + every determinant is a candidate key', 'Rare — professor can teach only in specific rooms', 'Decompose the table'],
      ]
    },
    note: 'In practice: normalize to 3NF for OLTP. Denormalize strategically for OLAP/reporting. "Normalize until it hurts, denormalize until it works."'
  },
  {
    id: '23',
    title: 'Keys — Primary, Foreign, Unique, Composite',
    tag: 'Design',
    tagColor: 'coral',
    table: {
      headers: ['Key Type', 'Purpose', 'Rules', 'Example'],
      rows: [
        ['Primary Key', 'Uniquely identify each row', 'NOT NULL, UNIQUE, one per table', 'users.id'],
        ['Foreign Key', 'Reference PK in another table', 'Must match existing PK or be NULL', 'orders.user_id → users.id'],
        ['Unique Key', 'Ensure column values are unique', 'Can be NULL (unlike PK)', 'users.email'],
        ['Composite Key', 'PK using multiple columns', 'Combination must be unique', '(order_id, product_id) in order_items'],
        ['Candidate Key', 'Any column(s) that could be PK', '—', 'email, phone (both could be PK)'],
        ['Surrogate Key', 'System-generated PK (auto-increment, UUID)', 'No business meaning', 'id BIGSERIAL'],
        ['Natural Key', 'Business-meaningful PK', 'Meaningful but may change', 'email, SSN'],
      ]
    },
    code: `CREATE TABLE order_items (
  order_id   BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id),
  quantity   INT NOT NULL DEFAULT 1,
  price      DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (order_id, product_id),  -- composite PK
  CONSTRAINT chk_qty CHECK (quantity > 0)
);`
  },
  {
    id: '25',
    title: 'Window Functions — RANK, ROW_NUMBER, LAG/LEAD',
    tag: 'Advanced',
    tagColor: 'violet',
    code: `-- Window functions perform calculations across rows related to current row
-- Unlike GROUP BY, they DON'T collapse rows

-- ROW_NUMBER — unique sequential number
SELECT name, salary, dept_id,
  ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS row_num
FROM employees;
-- Result: each dept numbered 1,2,3... by salary desc

-- RANK — same salary = same rank (gaps in sequence: 1,1,3)
-- DENSE_RANK — same salary = same rank (no gaps: 1,1,2)
SELECT name, salary, dept_id,
  RANK()       OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rank,
  DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dense_rank
FROM employees;

-- LAG / LEAD — access previous/next row value
SELECT order_date, total,
  LAG(total, 1)  OVER (ORDER BY order_date) AS prev_total,
  LEAD(total, 1) OVER (ORDER BY order_date) AS next_total,
  total - LAG(total, 1) OVER (ORDER BY order_date) AS daily_change
FROM daily_sales;

-- SUM/AVG running totals
SELECT order_date, total,
  SUM(total) OVER (ORDER BY order_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
  AVG(total) OVER (ORDER BY order_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS rolling_7day_avg
FROM daily_sales;

-- Top N per group using ROW_NUMBER
SELECT * FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn
  FROM employees
) ranked WHERE rn <= 3;  -- top 3 earners per department`,
    note: 'Window functions run after WHERE, GROUP BY, HAVING — they see the filtered result set. PARTITION BY is like GROUP BY but doesn\'t collapse rows.'
  },
  {
    id: '26',
    title: 'CTEs — WITH Clause',
    tag: 'Advanced',
    tagColor: 'violet',
    code: `-- CTE (Common Table Expression) — named subquery, improves readability
WITH high_value_customers AS (
  SELECT user_id, SUM(total) AS lifetime_value
  FROM orders
  WHERE status = 'COMPLETED'
  GROUP BY user_id
  HAVING SUM(total) > 50000
)
SELECT u.name, u.email, h.lifetime_value
FROM users u
JOIN high_value_customers h ON u.id = h.user_id
ORDER BY h.lifetime_value DESC;

-- Multiple CTEs
WITH
  completed_orders AS (
    SELECT * FROM orders WHERE status = 'COMPLETED'
  ),
  order_totals AS (
    SELECT user_id, COUNT(*) AS cnt, SUM(total) AS total
    FROM completed_orders GROUP BY user_id
  )
SELECT u.name, ot.cnt, ot.total
FROM users u JOIN order_totals ot ON u.id = ot.user_id;

-- Recursive CTE — hierarchy traversal (org chart, categories)
WITH RECURSIVE org_chart AS (
  SELECT id, name, manager_id, 0 AS level
  FROM employees WHERE manager_id IS NULL  -- top level (CEO)

  UNION ALL

  SELECT e.id, e.name, e.manager_id, oc.level + 1
  FROM employees e
  JOIN org_chart oc ON e.manager_id = oc.id  -- recursive join
)
SELECT REPEAT('  ', level) || name AS hierarchy
FROM org_chart ORDER BY level, name;`,
    note: 'CTE vs Subquery: CTEs are named and reusable in the same query. CTEs improve readability for complex queries. In PostgreSQL, CTEs are optimization fences (materialized by default before 12).'
  },
  {
    id: '27',
    title: 'Query Execution Order & Optimization',
    tag: 'Performance',
    tagColor: 'violet',
    code: `-- SQL Execution Order (NOT writing order):
-- 1. FROM + JOIN     — determine working table
-- 2. WHERE           — filter rows
-- 3. GROUP BY        — group rows
-- 4. HAVING          — filter groups
-- 5. SELECT          — choose columns, calculate expressions
-- 6. DISTINCT        — remove duplicates
-- 7. ORDER BY        — sort results
-- 8. LIMIT / OFFSET  — pagination

-- EXPLAIN ANALYZE — see query plan
EXPLAIN ANALYZE
SELECT u.name, COUNT(o.id)
FROM users u LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id;

-- Common optimizations:
-- 1. Use indexes on WHERE, JOIN, ORDER BY columns
-- 2. Avoid SELECT * — only fetch needed columns
-- 3. Use LIMIT for large result sets
-- 4. Avoid functions on indexed columns in WHERE
--    BAD:  WHERE YEAR(created_at) = 2026  -- index not used
--    GOOD: WHERE created_at BETWEEN '2026-01-01' AND '2026-12-31'
-- 5. Use EXISTS instead of IN for large subqueries
-- 6. Avoid N+1 — use JOINs instead of queries in loops
-- 7. Use connection pooling (HikariCP in Spring Boot)`,
    table: {
      headers: ['Anti-Pattern', 'Problem', 'Fix'],
      rows: [
        ['SELECT *', 'Fetches unnecessary data, breaks on schema change', 'List specific columns'],
        ['Function on indexed col in WHERE', 'Index not used', 'Rewrite to avoid function on the column'],
        ['N+1 queries', '100 users → 100 extra queries for orders', 'JOIN or include in single query'],
        ['OFFSET for large pages', 'OFFSET 1000000 scans 1M rows', 'Cursor-based pagination'],
        ['LIKE \'%word%\'', 'Can\'t use index (leading wildcard)', 'Full-text search (GIN index)'],
      ]
    }
  },
  {
    id: '28',
    title: 'SQL Quick Reference & Interview Q&A',
    tag: 'Quick Ref',
    tagColor: 'coral',
    table: {
      headers: ['Question', 'Answer'],
      rows: [
        ['WHERE vs HAVING?', 'WHERE filters rows before GROUP BY. HAVING filters groups after GROUP BY.'],
        ['DELETE vs TRUNCATE vs DROP?', 'DELETE: remove rows (can rollback). TRUNCATE: remove all rows fast (DDL). DROP: remove table.'],
        ['RANK vs DENSE_RANK vs ROW_NUMBER?', 'RANK: gaps on ties (1,1,3). DENSE_RANK: no gaps (1,1,2). ROW_NUMBER: always unique (1,2,3).'],
        ['INNER JOIN vs LEFT JOIN?', 'INNER: only matching rows. LEFT: all left rows + matching right (NULL if no match).'],
        ['What is a CTE?', 'Named temporary result set defined with WITH clause. Improves readability. Can be recursive.'],
        ['NULL = NULL?', 'Returns NULL (not TRUE). Always use IS NULL / IS NOT NULL.'],
        ['What is normalization?', 'Organizing tables to reduce redundancy. 1NF→2NF→3NF→BCNF each eliminating a type of dependency.'],
        ['Clustered vs Non-clustered index?', 'Clustered: table rows physically ordered by index (one per table, usually PK). Non-clustered: separate structure with pointers.'],
        ['What is a transaction?', 'Unit of work that is atomic — either all statements commit or all rollback. Follows ACID.'],
        ['UNION vs UNION ALL?', 'UNION: removes duplicates (slower). UNION ALL: keeps all rows (faster).'],
      ]
    }
  },
]