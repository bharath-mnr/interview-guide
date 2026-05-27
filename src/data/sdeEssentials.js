export const sdeTopics = [
  {
    id: '01',
    title: 'React + Vite — Professional Folder Structure',
    tag: 'Structure',
    tagColor: 'coral',
    code: `my-react-app/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images, fonts, SVGs
│   ├── components/
│   │   ├── common/          # Button, Input, Modal
│   │   └── layout/          # Header, Footer, Navbar
│   ├── pages/               # One folder per route
│   │   ├── Home/
│   │   ├── Login/
│   │   └── Dashboard/
│   ├── features/            # Redux slices / feature modules
│   │   └── auth/
│   │       ├── authSlice.js
│   │       └── authApi.js
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.js
│   │   └── useFetch.js
│   ├── services/            # Axios instances + API calls
│   │   ├── api.js
│   │   └── userService.js
│   ├── store/               # Redux / Zustand
│   ├── context/             # React Context providers
│   ├── utils/               # Pure helper functions
│   └── constants/           # App-wide constants
├── .env                     # Local dev env vars
├── .env.production          # Production overrides
├── .gitignore               # Must include .env!
├── vite.config.js
└── package.json`
  },
  {
    id: '02',
    title: 'Spring Boot — Professional Folder Structure',
    tag: 'Structure',
    tagColor: 'coral',
    table: {
      headers: ['Layer', 'Annotation', 'Responsibility', 'Talks to'],
      rows: [
        ['Controller', '@RestController', 'Receives HTTP requests, returns responses', 'Service'],
        ['Service', '@Service', 'Business logic, orchestration', 'Repository, other Services'],
        ['Repository', '@Repository', 'Database queries, CRUD', 'Database (via JPA)'],
        ['Entity', '@Entity', 'Maps to DB table', 'Repository'],
        ['DTO', 'Plain class', 'Data shape for request/response', 'Controller ↔ Service'],
      ]
    },
    code: `src/main/java/com/company/app/
├── MyApp.java               # @SpringBootApplication
├── config/
│   ├── SecurityConfig.java
│   ├── CorsConfig.java
├── controller/              # @RestController
│   ├── AuthController.java
│   └── UserController.java
├── service/                 # @Service
├── repository/              # @Repository
├── entity/                  # @Entity
├── dto/
│   ├── request/
│   └── response/
├── exception/
│   └── GlobalExceptionHandler.java
└── security/
    ├── JwtUtil.java
    └── JwtAuthFilter.java`
  },
  {
    id: '03',
    title: 'What is .env — React/Vite Environment Variables',
    tag: 'Config',
    tagColor: 'acid',
    code: `# .env — in project root, next to package.json
# RULE: All variables MUST start with VITE_ to be exposed to browser

VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=MyApp
VITE_GOOGLE_MAPS_KEY=AIza...

# Variables WITHOUT VITE_ prefix — NOT accessible in browser
DB_PASSWORD=secret123     # Never exposed to browser ✓
JWT_SECRET=supersecret    # Never exposed to browser ✓

// Accessing in React/Vite code
const apiUrl = import.meta.env.VITE_API_BASE_URL;
// NOT process.env.VITE_API_BASE_URL — that's CRA!

// Check environment
if (import.meta.env.DEV) { console.log('Development mode'); }
console.log(import.meta.env.MODE); // 'development' | 'production'`,
    table: {
      headers: ['File', 'When loaded', 'Purpose'],
      rows: [
        ['.env', 'Always', 'Default values (committed, no secrets)'],
        ['.env.local', 'Always (overrides .env)', 'Local overrides — NEVER commit'],
        ['.env.development', 'vite / npm run dev', 'Dev-specific values'],
        ['.env.production', 'vite build', 'Prod values — no secrets'],
        ['.env.staging', '--mode staging', 'Staging environment'],
      ]
    }
  },
  {
    id: '04',
    title: 'application.properties vs application.yml',
    tag: 'Config',
    tagColor: 'acid',
    code: `# application.properties — flat key=value
server.port=8080
spring.datasource.url=jdbc:postgresql://localhost:5432/mydb
spring.datasource.password=\${DB_PASSWORD}
app.jwt.secret=\${JWT_SECRET}
app.jwt.expiration=86400000

# application.yml — same config, YAML (nested is cleaner)
server:
  port: 8080
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/mydb
    password: \${DB_PASSWORD}
app:
  jwt:
    secret: \${JWT_SECRET}
    expiration: 86400000

# Dev profile
# java -jar app.jar --spring.profiles.active=prod
# Or: SPRING_PROFILES_ACTIVE=prod`
  },
  {
    id: '06',
    title: 'Security Keys — JWT, API Keys, OAuth Secrets',
    tag: 'Security',
    tagColor: 'coral',
    table: {
      headers: ['Key Type', 'What it is', 'Who holds it'],
      rows: [
        ['JWT Secret', 'Signs/verifies JWT tokens — anyone with this can forge tokens', 'Backend only — NEVER frontend'],
        ['API Key', 'Identifies your app to a third-party service', 'Backend only — NEVER commit'],
        ['OAuth Client Secret', 'Proves you\'re the registered OAuth2 app', 'Backend only'],
        ['Database Password', 'Password for DB connection', 'Backend env var only'],
        ['Private Key (RSA)', 'Asymmetric JWT — signs tokens', 'Backend only'],
        ['Public Key (RSA)', 'Pair of private key — verifies tokens', 'Can be shared'],
      ]
    },
    code: `# Generating secure secret (terminal)
openssl rand -base64 32
# Output: 8Zz+mNK7hVF3rQ9yXpE2wL0bTcJa1oGiUsDv4=

# JWT Structure (Base64URL)
# eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOjQyfQ.XXXXX
# ^header               ^payload              ^signature
# IMPORTANT: Payload is base64 — NOT encrypted!
# The SIGNATURE is what you can't fake without the secret.`,
    note: 'NEVER put passwords or sensitive data in JWT payload! The payload is just base64-encoded — anyone can decode it.'
  },
  {
    id: '07',
    title: 'How to Store Secrets Safely',
    tag: 'Security',
    tagColor: 'coral',
    table: {
      headers: ['Where', 'Use For', 'Environment', 'How'],
      rows: [
        ['.env.local', 'Local dev secrets', 'Local only', 'Add to .gitignore, never commit'],
        ['OS Environment Variables', 'CI/CD, Docker, server', 'All', 'export JWT_SECRET=xxx'],
        ['GitHub Secrets', 'GitHub Actions CI/CD', 'CI/CD pipelines', 'Settings > Secrets > Actions'],
        ['AWS Secrets Manager', 'Production secrets', 'Prod', 'SDK call at startup to fetch secrets'],
        ['HashiCorp Vault', 'Enterprise secret management', 'Prod', 'API call or Spring Cloud Vault'],
      ]
    },
    code: `# Spring Boot reads OS env vars automatically
# If application.yml has: password: \${DB_PASSWORD}
# Spring looks for env var named DB_PASSWORD

# Local run (Mac/Linux):
export DB_PASSWORD=mypassword
export JWT_SECRET=my256bitsecret
java -jar app.jar

# Docker run with env vars:
docker run -e DB_PASSWORD=mypassword -e JWT_SECRET=abc myapp:latest`,
    note: 'NEVER hardcode secrets in Java/JS/YAML files committed to git. Even private repos get breached. Use env vars always.'
  },
  {
    id: '08',
    title: 'Browser Storage Comparison',
    tag: 'Frontend',
    tagColor: 'sky',
    table: {
      headers: ['Storage', 'Capacity', 'Lifetime', 'Sent to Server?', 'Use For'],
      rows: [
        ['localStorage', '5–10 MB', 'Forever (until cleared)', 'No', 'User preferences, themes, cached data'],
        ['sessionStorage', '5–10 MB', 'Tab session only', 'No', 'Temp form state, wizard step data'],
        ['Cookie', '4 KB', 'Set expiry (or session)', 'Yes (every request)', 'Auth tokens (HttpOnly), session ID'],
        ['IndexedDB', 'Unlimited', 'Forever', 'No', 'Large offline data, files, blobs'],
        ['Memory (JS var)', 'RAM limit', 'Until page reload', 'No', 'Ephemeral state (use React state instead)'],
      ]
    },
    code: `// localStorage — persists across browser sessions
localStorage.setItem('theme', 'dark');
const theme = localStorage.getItem('theme');

// Storing objects — must JSON stringify/parse
localStorage.setItem('user', JSON.stringify({ id: 1, name: 'Bharath' }));
const user = JSON.parse(localStorage.getItem('user'));

// sessionStorage — cleared when tab closes
sessionStorage.setItem('currentStep', '2');`,
    note: 'JWT Security: localStorage is vulnerable to XSS. HttpOnly Cookie is safer for auth tokens — JS cannot read it.'
  },
  {
    id: '10',
    title: 'CORS — What It Is and How to Fix It',
    tag: 'Backend',
    tagColor: 'violet',
    content: `CORS (Cross-Origin Resource Sharing) is a browser security policy. When your React app (localhost:5173) calls Spring Boot (localhost:8080), the browser blocks the request because the origins differ.`,
    code: `// Fix 1: @CrossOrigin on Controller (quick fix)
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController { }

// Fix 2: Global CORS Config (production approach)
@Configuration
public class CorsConfig {
  @Bean
  public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of(
      "http://localhost:5173",
      "https://myapp.com"
    ));
    config.setAllowedMethods(List.of("GET","POST","PUT","DELETE","OPTIONS"));
    config.setAllowedHeaders(List.of("*"));
    config.setAllowCredentials(true);
    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", config);
    return source;
  }
}`,
    table: {
      headers: ['Situation', 'Fix'],
      rows: [
        ['Local dev, React on 5173 calling Spring on 8080', 'Add Vite proxy — no CORS needed'],
        ['Same server, both on port 80', 'No CORS needed — same origin'],
        ['Different domains in production', 'CorsConfigurationSource with allowed origins'],
        ['Only one controller needs it', '@CrossOrigin on that controller'],
        ['Need credentials (cookies) with CORS', 'setAllowCredentials(true) + specific origins (not *)'],
      ]
    }
  },
  {
    id: '13',
    title: 'Axios — Setup, Interceptors, Base URL',
    tag: 'Frontend',
    tagColor: 'sky',
    code: `// src/services/api.js — central Axios config
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
})

// REQUEST interceptor — attach JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = \`Bearer \${token}\`
  return config
})

// RESPONSE interceptor — global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api`
  },
  {
    id: '15',
    title: 'Authentication Flow — Login to Protected Route',
    tag: 'Auth',
    tagColor: 'acid',
    table: {
      headers: ['Step', 'Frontend (React)', 'Backend (Spring Boot)'],
      rows: [
        ['1', 'POST /auth/login {email, password}', 'AuthController.login()'],
        ['2', 'Send credentials to backend', 'AuthService → check DB → BCrypt verify'],
        ['3', '—', 'JwtUtil.generateToken(userId, roles, expiry)'],
        ['4', 'Store token (localStorage/cookie)', 'Return { token, user }'],
        ['5', 'Attach Authorization: Bearer <token>', 'JwtAuthFilter validates on each request'],
        ['6', 'Token valid → allow access', 'SecurityContext populated → controller runs'],
      ]
    },
    code: `// React AuthContext
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    const { token, user } = res.data
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    setUser(user)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }
  // ...
}`
  },
  {
    id: '17',
    title: 'React Router + Protected Routes',
    tag: 'Frontend',
    tagColor: 'sky',
    code: `// ProtectedRoute.jsx
function ProtectedRoute({ children, requiredRole }) {
  const { user } = useAuth()

  if (!user) return <Navigate to='/login' replace />
  if (requiredRole && user.role !== requiredRole)
    return <Navigate to='/unauthorized' replace />

  return children
}

// App.jsx
<BrowserRouter>
  <AuthProvider>
    <Routes>
      <Route path='/login' element={<Login />} />
      <Route path='/dashboard' element={
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      } />
      <Route path='/admin' element={
        <ProtectedRoute requiredRole='ADMIN'>
          <AdminPanel />
        </ProtectedRoute>
      } />
      <Route path='/' element={<Navigate to='/dashboard' />} />
    </Routes>
  </AuthProvider>
</BrowserRouter>`
  },
  {
    id: '20',
    title: 'API Naming Conventions',
    tag: 'Design',
    tagColor: 'violet',
    table: {
      headers: ['Rule', 'Good', 'Bad'],
      rows: [
        ['Use nouns not verbs', '/api/users', '/api/getUsers'],
        ['Plural for collections', '/api/users', '/api/user'],
        ['Nested for relationships', '/api/users/42/orders', '/api/getUserOrders?id=42'],
        ['Lowercase with hyphens', '/api/user-profiles', '/api/userProfiles'],
        ['Version the API', '/api/v1/users', '/api/users (no version)'],
        ['Use HTTP methods, not words', 'DELETE /api/users/42', '/api/deleteUser/42'],
        ['Query params for filtering', 'GET /api/users?role=admin', 'GET /api/getActiveAdmins'],
      ]
    }
  },
  {
    id: '22',
    title: 'Git Workflow — Branching, PRs, Commits',
    tag: 'Git',
    tagColor: 'acid',
    table: {
      headers: ['Branch Type', 'Naming Convention', 'Created from', 'Merged to'],
      rows: [
        ['main / master', 'main', '—', 'Never directly committed to'],
        ['develop', 'develop', 'main', 'main (via release)'],
        ['Feature', 'feature/user-authentication', 'develop', 'develop (via PR)'],
        ['Bug fix', 'fix/login-token-expiry', 'develop', 'develop (via PR)'],
        ['Hotfix', 'hotfix/critical-db-bug', 'main', 'main + develop'],
      ]
    },
    code: `# Conventional Commit Messages
# Format: <type>(<scope>): <description>

feat(auth): add JWT refresh token endpoint
fix(user): resolve null pointer on empty email field
refactor(api): extract payment service from order service
docs(readme): update local setup instructions
test(user): add unit tests for UserService.createUser()
chore(deps): upgrade Spring Boot to 3.3.0

# Types: feat | fix | refactor | docs | test | chore | style | perf`
  },
  {
    id: '23',
    title: 'Git Commands Every SDE Uses Daily',
    tag: 'Git',
    tagColor: 'acid',
    code: `# Start working
git clone https://github.com/org/repo.git
git checkout -b feature/my-feature    # create + switch
git pull origin develop               # update with latest

# Daily workflow
git status                            # see what changed
git add src/components/Login.jsx      # stage specific file
git commit -m 'feat(auth): add login form validation'
git push origin feature/my-feature

# Keeping branch updated
git fetch origin
git rebase origin/develop             # cleaner than merge

# Undo mistakes
git restore Login.jsx                 # discard uncommitted changes
git reset --soft HEAD~1               # undo last commit, keep changes
git reset --hard HEAD~1               # undo last commit, discard changes

# Stash work in progress
git stash                             # save WIP temporarily
git stash pop                         # restore WIP
git log --oneline --graph             # visual branch tree`
  },
  {
    id: '24',
    title: 'Docker — What It Is and Why You Need It',
    tag: 'DevOps',
    tagColor: 'violet',
    table: {
      headers: ['Concept', 'Analogy', 'Description'],
      rows: [
        ['Image', 'Recipe / class', 'Blueprint — read-only snapshot of app + dependencies'],
        ['Container', 'Running instance', 'A running image — isolated process'],
        ['Dockerfile', 'Instructions to bake a cake', 'Script to build an image step by step'],
        ['Registry', 'App Store', 'hub.docker.com — stores and shares images'],
        ['Volume', 'USB drive', 'Persists data outside container'],
        ['Docker Compose', 'Orchestrator', 'Run multiple containers together'],
      ]
    },
    code: `# Essential Docker commands
docker build -t myapp:1.0 .          # build image
docker run -p 8080:8080 myapp:1.0    # run container
docker run -d myapp:1.0              # run in background
docker ps                            # list running containers
docker logs container-id             # view container output
docker exec -it container-id bash    # SSH into container
docker-compose up -d                 # start all services
docker-compose down                  # stop all services`
  },
  {
    id: '25',
    title: 'Dockerfile for Spring Boot',
    tag: 'DevOps',
    tagColor: 'violet',
    code: `# Multi-stage build — smaller final image
# Stage 1: Build
FROM maven:3.9-eclipse-temurin-21 AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline -B     # cache dependencies
COPY src ./src
RUN mvn clean package -DskipTests    # build JAR

# Stage 2: Run (only JRE — much smaller)
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar

# Non-root user (security best practice)
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`
  },
  {
    id: '28',
    title: 'Deployment Basics — Build, Package, Deploy',
    tag: 'DevOps',
    tagColor: 'violet',
    table: {
      headers: ['Platform', 'Best For', 'Free Tier?', 'How to Deploy'],
      rows: [
        ['Vercel', 'React/Next.js frontends', 'Yes', 'Connect GitHub repo, auto-deploy'],
        ['Netlify', 'React/static frontends', 'Yes', 'Connect GitHub or drag /dist folder'],
        ['Railway', 'Full-stack (frontend + backend)', 'Yes (limited)', 'Connect GitHub, detects stack'],
        ['Render', 'Spring Boot + PostgreSQL', 'Yes (slow cold start)', 'Connect GitHub, add env vars'],
        ['AWS EC2', 'Production backend', 'No', 'SSH in, java -jar or Docker'],
        ['AWS S3 + CloudFront', 'React production', 'Very cheap', 'Upload /dist to S3 bucket'],
      ]
    },
    code: `# Deploy React to Vercel
# 1. Push code to GitHub
# 2. Import project in vercel.com
# 3. Set VITE_API_BASE_URL=https://myapp.railway.app/api
# 4. Vercel runs npm run build and deploys /dist automatically

# Deploy Spring Boot to Railway
# 1. Push code to GitHub
# 2. Connect GitHub repo in Railway
# 3. Add env vars in Railway dashboard
# 4. Railway auto-detects pom.xml → runs mvn package → starts app`
  },
  {
    id: '29',
    title: 'Common Developer Mistakes & Fixes',
    tag: 'Quick Ref',
    tagColor: 'coral',
    table: {
      headers: ['Mistake', 'Why Bad', 'Fix'],
      rows: [
        ['Committing .env with secrets', 'Secrets on internet forever (bots scrape GitHub)', 'Add to .gitignore immediately. Use env vars.'],
        ['Hardcoding localhost:8080 in React', 'Breaks in production', 'Use VITE_API_BASE_URL env var + Vite proxy'],
        ['No error handling in API calls', 'App crashes silently, user sees blank screen', 'try/catch + axios interceptor + toast'],
        ['console.log left in production', 'Performance leak, security (logs sensitive data)', 'Use linting rules + remove before PR'],
        ['No loading state in UI', 'User sees blank screen during fetch', 'Always loading=true while fetching'],
        ['Direct DB password in application.yml', 'Committed to git = compromised', 'Use ${DB_PASSWORD} referencing env var'],
        ['Using HTTP in production', 'Traffic interceptable', 'Always HTTPS — free via Let\'s Encrypt'],
        ['No CORS config', 'CORS error blocks all API calls from frontend', 'Configure CorsConfigurationSource globally'],
        ['Storing JWT in localStorage', 'XSS attack can steal token', 'Use HttpOnly cookie or understand the risk'],
        ['Not handling 401 globally', 'Every component has its own logout logic', 'Axios response interceptor handles 401 centrally'],
      ]
    }
  },
]
