export const restTopics = [
  {
    id: '01',
    title: 'What is REST API',
    tag: 'Foundation',
    tagColor: 'sky',
    content: `REST (Representational State Transfer) is an architectural style for designing networked applications where two systems communicate over HTTP using standard web methods, resources are identified by URLs, and requests are stateless.`,
    table: {
      headers: ['Method', 'Purpose', 'Idempotent'],
      rows: [
        ['GET', 'Read a resource', 'Yes'],
        ['POST', 'Create a new resource', 'No'],
        ['PUT', 'Replace entire resource', 'Yes'],
        ['PATCH', 'Partial update', 'No'],
        ['DELETE', 'Remove resource', 'Yes'],
      ]
    },
    note: 'One-liner: A REST API is a stateless, resource-oriented interface that uses standard HTTP methods to enable communication between systems.'
  },
  {
    id: '02',
    title: 'REST Principles (All 6)',
    tag: 'Foundation',
    tagColor: 'sky',
    table: {
      headers: ['Principle', 'Core Purpose', 'Why it matters'],
      rows: [
        ['Client–Server Separation', 'UI and logic/DB are independent', 'Independent development, deployment, and scaling'],
        ['Statelessness', 'Server stores NO session between requests', 'Horizontal scaling — any server handles any request'],
        ['Uniform Interface', 'Consistent interaction via URIs + HTTP verbs', 'Decouples client and server'],
        ['Resource-Based', 'Everything is a resource identified by URI', 'Clean API leveraging full HTTP semantics'],
        ['Cacheability', 'Responses declare cache behaviour', 'Reduces server load, improves latency'],
        ['Layered System', 'Client doesn\'t know intermediaries', 'Improves security, scalability, flexibility'],
      ]
    }
  },
  {
    id: '04',
    title: 'Request & Response Structure',
    tag: 'HTTP',
    tagColor: 'violet',
    code: `// HTTP Request
POST /users HTTP/1.1
Host: api.example.com
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json

{ "name": "Bharath", "email": "bharath@email.com" }

// HTTP Response
HTTP/1.1 201 Created
Content-Type: application/json
ETag: "v2"

{ "id": 10, "name": "Bharath" }`,
    table: {
      headers: ['Part', 'Description', 'Required?'],
      rows: [
        ['Request Line', 'METHOD + URI + HTTP Version', 'Yes'],
        ['Headers', 'Metadata (auth, content-type, cache)', 'Yes'],
        ['Body', 'Data payload (POST, PUT, PATCH)', 'No (GET has none)'],
      ]
    }
  },
  {
    id: '05',
    title: 'Headers, Body & Params',
    tag: 'HTTP',
    tagColor: 'violet',
    table: {
      headers: ['Header', 'Purpose'],
      rows: [
        ['Authorization', 'Pass token or credentials'],
        ['Content-Type', 'Format of the body (application/json)'],
        ['Accept', 'Expected response format'],
        ['Cache-Control', 'Caching behaviour'],
        ['ETag', 'Version identifier for cache validation'],
      ]
    },
    code: `// Path Params — identify specific resource (mandatory)
GET /users/10

// Query Params — filter, sort, paginate (optional)
GET /users?role=admin&page=2&limit=20

// Body — actual data payload
POST /login
Content-Type: application/json
{ "username": "bharath", "password": "secret" }`,
    note: 'Headers define request behaviour, body carries data, path params identify resources, and query params filter/sort/paginate.'
  },
  {
    id: '06',
    title: 'URI / Endpoint Design',
    tag: 'Design',
    tagColor: 'acid',
    table: {
      headers: ['❌ Bad Design', '✅ Good Design'],
      rows: [
        ['/getAllUsers', 'GET /users'],
        ['/deleteUser?id=5', 'DELETE /users/5'],
        ['/updateOrder', 'PUT /orders/10'],
        ['/users?delete=true', 'DELETE /users/10'],
        ['/getUser/10/getOrders', 'GET /users/10/orders'],
      ]
    },
    code: `// Well-Designed REST Endpoint Set
GET    /users           → list all users
POST   /users           → create user
GET    /users/{id}      → get one user
PATCH  /users/{id}      → partial update
DELETE /users/{id}      → delete user
GET    /users/{id}/orders → user's orders

// Filtering & Sorting
GET /products?category=mobile&sort=price&page=2

// Versioning
/api/v1/users
/api/v2/users`
  },
  {
    id: '07',
    title: 'Authentication & Authorization',
    tag: 'Security',
    tagColor: 'coral',
    table: {
      headers: ['Concept', 'Question it Answers', 'When'],
      rows: [
        ['Authentication', 'Who are you?', 'First — verify identity'],
        ['Authorization', 'What are you allowed to do?', 'After authentication'],
      ]
    },
    code: `// API Key
Authorization: Api-Key abc123

// Basic Auth (avoid unless HTTPS)
Authorization: Basic base64(user:pass)

// Bearer Token (most common)
Authorization: Bearer <token>

// JWT Structure
// Header.Payload.Signature (Base64URL)
// Payload: { sub: "10", role: "admin", exp: 1712345678 }
// IMPORTANT: Payload is NOT encrypted — just base64!
// The SIGNATURE is what you cannot fake without the secret.`,
    note: 'Best Practice: Tokens in Authorization header, NEVER in URL. Use short-lived access tokens + refresh tokens.'
  },
  {
    id: '08',
    title: 'Security — HTTPS & CORS',
    tag: 'Security',
    tagColor: 'coral',
    code: `// CORS — Server must send these headers
Access-Control-Allow-Origin: https://frontend.com
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Authorization

// Preflight (browser asks first)
OPTIONS /users → server responds with CORS headers

// Spring Boot Global CORS
@Bean
public CorsConfigurationSource corsConfigurationSource() {
  CorsConfiguration config = new CorsConfiguration();
  config.setAllowedOrigins(List.of(
    "http://localhost:5173",
    "https://myapp.com"
  ));
  config.setAllowedMethods(List.of("GET","POST","PUT","DELETE","OPTIONS"));
  config.setAllowCredentials(true);
  // ...
}`,
    table: {
      headers: ['Aspect', 'HTTPS', 'CORS'],
      rows: [
        ['Purpose', 'Secure data transmission', 'Control browser access'],
        ['Protects', 'Data in transit', 'Frontend → API calls'],
        ['Enforced by', 'Network + server', 'Browser only'],
        ['Applies to', 'All clients', 'Browsers only'],
      ]
    }
  },
  {
    id: '09',
    title: 'HTTP Status Codes',
    tag: 'HTTP',
    tagColor: 'violet',
    table: {
      headers: ['Code', 'Meaning', 'When to Use'],
      rows: [
        ['200', 'OK', 'Successful GET/PUT/PATCH'],
        ['201', 'Created', 'Resource successfully created (POST)'],
        ['204', 'No Content', 'Success with no response body (DELETE)'],
        ['304', 'Not Modified', 'Cached response still valid (ETag match)'],
        ['400', 'Bad Request', 'Validation error / malformed request'],
        ['401', 'Unauthorized', 'Missing or invalid authentication token'],
        ['403', 'Forbidden', 'Authenticated but not authorized'],
        ['404', 'Not Found', 'Resource does not exist'],
        ['409', 'Conflict', 'Duplicate resource / state conflict'],
        ['422', 'Unprocessable Entity', 'Valid format but business rule violation'],
        ['429', 'Too Many Requests', 'Rate limit exceeded'],
        ['500', 'Internal Server Error', 'Unexpected server failure'],
        ['503', 'Service Unavailable', 'Server temporarily down / overloaded'],
      ]
    },
    note: 'Interview insight: 401 = not authenticated. 403 = authenticated but not permitted. This distinction is commonly tested.'
  },
  {
    id: '10',
    title: 'Idempotency',
    tag: 'Design',
    tagColor: 'acid',
    content: `An operation is idempotent if calling it multiple times produces the same result as calling it once. Critical for safe retry logic.`,
    table: {
      headers: ['Method', 'Idempotent', 'Safe (Read-only)', 'Why'],
      rows: [
        ['GET', 'Yes', 'Yes', 'Reads only, no side effects'],
        ['HEAD', 'Yes', 'Yes', 'Same as GET but no body'],
        ['PUT', 'Yes', 'No', 'Replacing with same data = same result'],
        ['DELETE', 'Yes', 'No', 'Deleting already-deleted = 404, no change'],
        ['POST', 'No', 'No', 'Creates a new resource each call'],
        ['PATCH', 'No', 'No', 'Incremental; repeated calls may differ'],
      ]
    },
    code: `// Idempotency Keys for POST (e.g. payments)
POST /payments
Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000
{ "amount": 500, "currency": "INR" }
// Server: if this key was processed before, return same response.`,
    note: 'GET, PUT, DELETE are idempotent; POST is NOT — retry POST = duplicate data.'
  },
  {
    id: '11',
    title: 'Error Handling',
    tag: 'Design',
    tagColor: 'acid',
    code: `// Standard Error Response
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "status": 400,
  "error": "Bad Request",
  "message": "Email is invalid",
  "path": "/users",
  "timestamp": "2026-02-05T10:30:00Z"
}`,
    table: {
      headers: ['Best Practice', 'Details'],
      rows: [
        ['Use correct HTTP codes', 'Never return 200 for errors'],
        ['Consistent schema', 'Always return same error response shape'],
        ['No stack traces', 'Never expose internals to clients'],
        ['Human-readable', 'Meaningful error messages for developers'],
        ['Log internally', 'Detailed errors server-side; safe messages to client'],
      ]
    }
  },
  {
    id: '13',
    title: 'Caching',
    tag: 'Performance',
    tagColor: 'sky',
    table: {
      headers: ['Directive', 'Meaning'],
      rows: [
        ['max-age=3600', 'Cache for 3600 seconds'],
        ['no-cache', 'Revalidate with server before using cached response'],
        ['no-store', 'Never cache this response'],
        ['public', 'Cacheable by any intermediary'],
        ['private', 'Cacheable by client only'],
      ]
    },
    code: `// ETag Cache Validation
// 1. Server returns:
ETag: "abc123"

// 2. Client sends:
If-None-Match: "abc123"

// 3. If unchanged:
304 Not Modified  // no body, saves bandwidth

// 4. If changed:
200 OK + new ETag + new body`,
    note: 'Best Practice: Cache GET aggressively. Use ETag for validation. Never cache sensitive user-specific data publicly.'
  },
  {
    id: '14',
    title: 'Versioning',
    tag: 'Design',
    tagColor: 'acid',
    table: {
      headers: ['Strategy', 'Example', 'Pros', 'Cons'],
      rows: [
        ['URI (most common)', '/api/v1/users', 'Simple, visible', 'URI pollution'],
        ['Header (REST-pure)', 'Accept: application/vnd.myapp.v2+json', 'Clean URIs', 'Less visible'],
        ['Query Param (avoid)', '/users?version=2', 'Simple', 'Not recommended'],
      ]
    },
    note: 'Best practice: use URI versioning for simplicity. Use header versioning for strict REST compliance in mature APIs.'
  },
  {
    id: '15',
    title: 'Pagination & Filtering',
    tag: 'Design',
    tagColor: 'acid',
    code: `// Offset-based (most common)
GET /users?page=2&limit=20

// Cursor-based (large datasets)
GET /users?cursor=abc&limit=20

// Standard Paginated Response
{
  "data": [...],
  "page": 2,
  "limit": 20,
  "totalRecords": 250,
  "totalPages": 13
}

// Filtering & Sorting
GET /orders?status=completed&date=2026-02-01
GET /products?category=phone&sort=price&order=asc`
  },
  {
    id: '16',
    title: 'Rate Limiting',
    tag: 'Performance',
    tagColor: 'sky',
    code: `// Rate Limit Response Headers
X-RateLimit-Limit: 100       // max requests per window
X-RateLimit-Remaining: 34   // requests left
X-RateLimit-Reset: 1712345678 // when window resets

// When limit exceeded:
HTTP/1.1 429 Too Many Requests
Retry-After: 60`,
    table: {
      headers: ['Strategy', 'Description', 'Best For'],
      rows: [
        ['Fixed Window', 'N requests per minute, resets hard', 'Simple use cases'],
        ['Sliding Window', 'Rolling N requests per last 60s', 'Smoother, more accurate'],
        ['Token Bucket', 'Tokens replenish over time; burst allowed', 'APIs needing burst capacity'],
        ['Leaky Bucket', 'Requests processed at fixed rate', 'Strict flow control'],
      ]
    },
    note: 'Rate limiting is enforced at API Gateway (Kong, AWS API Gateway, Nginx), reverse proxy, or application middleware.'
  },
  {
    id: '17',
    title: 'HATEOAS',
    tag: 'Advanced',
    tagColor: 'coral',
    code: `// Response with HATEOAS — client discovers next actions
{
  "id": 10,
  "name": "Bharath",
  "links": [
    { "rel": "self",   "href": "/users/10",        "method": "GET" },
    { "rel": "orders", "href": "/users/10/orders", "method": "GET" },
    { "rel": "update", "href": "/users/10",        "method": "PATCH" },
    { "rel": "delete", "href": "/users/10",        "method": "DELETE" }
  ]
}`,
    note: 'HATEOAS is theoretically ideal but rarely fully implemented in practice. Useful to know for senior-level discussions. API is self-documenting — clients discover available actions.'
  },
  {
    id: '18',
    title: 'REST vs SOAP',
    tag: 'Key Diff',
    tagColor: 'coral',
    table: {
      headers: ['Aspect', 'REST', 'SOAP'],
      rows: [
        ['Type', 'Architectural style', 'Protocol'],
        ['Data Format', 'JSON, XML, HTML', 'XML only'],
        ['Protocol', 'HTTP', 'HTTP, SMTP, TCP'],
        ['Coupling', 'Loosely coupled', 'Tightly coupled'],
        ['Performance', 'Lightweight, fast', 'Heavy, verbose'],
        ['Caching', 'Supported', 'Not natively'],
        ['Security', 'HTTPS + JWT', 'WS-Security built in'],
        ['Use Cases', 'Web/mobile APIs, microservices', 'Enterprise, banking, legacy'],
        ['Learning Curve', 'Low', 'High'],
      ]
    },
    note: 'REST is lightweight, flexible, and uses JSON over HTTP. SOAP is a strict protocol with XML and built-in security — used in legacy/enterprise.'
  },
]
