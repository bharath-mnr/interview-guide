export const springTopics = [
  {
    id: '01',
    title: 'Spring Framework Overview — Core Concepts',
    tag: 'Foundation',
    tagColor: 'sky',
    table: {
      headers: ['Module', 'Purpose', 'Key Classes/Annotations'],
      rows: [
        ['Core Container', 'IoC, DI, Bean lifecycle', 'ApplicationContext, BeanFactory'],
        ['Spring MVC', 'Web layer, REST APIs', '@RestController, @RequestMapping'],
        ['Spring Data JPA', 'Database access abstraction', 'JpaRepository, @Entity'],
        ['Spring Security', 'Authentication & Authorization', 'SecurityFilterChain, @PreAuthorize'],
        ['Spring AOP', 'Cross-cutting concerns', '@Aspect, @Before, @Around'],
        ['Spring Boot', 'Auto-configuration, embedded server', '@SpringBootApplication, starters'],
      ]
    },
    note: 'Spring Boot = Spring Framework + Auto-configuration + Embedded Tomcat + Starter POMs. You write business logic; Spring wires everything.'
  },
  {
    id: '02',
    title: 'IoC — Inversion of Control',
    tag: 'Foundation',
    tagColor: 'sky',
    content: 'IoC means the framework controls object creation and lifecycle — not your code. You declare what you need; Spring creates and injects it.',
    code: `// WITHOUT IoC — tight coupling
class OrderService {
  UserService userService = new UserService();  // YOU create dependency
  EmailService emailService = new EmailService();
}

// WITH IoC — Spring creates and manages objects
@Service
class OrderService {
  // Spring injects these — loose coupling
  private final UserService userService;
  private final EmailService emailService;

  // Constructor injection (preferred)
  OrderService(UserService us, EmailService es) {
    this.userService = us;
    this.emailService = es;
  }
}`,
    note: 'The Hollywood Principle: "Don\'t call us, we\'ll call you." Your code doesn\'t instantiate dependencies — Spring calls your constructors.'
  },
  {
    id: '03',
    title: 'Dependency Injection — Types & Examples',
    tag: 'Foundation',
    tagColor: 'sky',
    code: `// 1. Constructor Injection (PREFERRED — immutable, testable)
@Service
class UserService {
  private final UserRepository repo;
  private final EmailService emailService;

  // @Autowired optional if single constructor (Spring 4.3+)
  UserService(UserRepository repo, EmailService emailService) {
    this.repo = repo;
    this.emailService = emailService;
  }
}

// 2. Setter Injection (for optional dependencies)
@Service
class ReportService {
  private CacheService cacheService;

  @Autowired(required = false)
  void setCacheService(CacheService cs) { this.cacheService = cs; }
}

// 3. Field Injection (NOT recommended — hard to test)
@Service
class BadService {
  @Autowired UserRepository repo; // can't test without Spring context
}`,
    table: {
      headers: ['Type', 'Pros', 'Cons', 'Recommendation'],
      rows: [
        ['Constructor', 'Immutable, null-safe, testable, explicit', 'Verbose for many deps', '✅ Always prefer'],
        ['Setter', 'Optional deps, reconfigurable', 'Mutable, no null safety', '⚠️ Optional deps only'],
        ['Field', 'Concise', 'Not testable without Spring, hides deps', '❌ Avoid'],
      ]
    }
  },
  {
    id: '04',
    title: 'Spring Bean — Lifecycle & Scopes',
    tag: 'Foundation',
    tagColor: 'sky',
    code: `@Component
class MyBean {
  @PostConstruct            // runs after injection — init logic
  void init() { System.out.println("Bean ready"); }

  @PreDestroy               // runs before container shuts down
  void cleanup() { System.out.println("Bean destroyed"); }
}

// Custom init/destroy
@Bean(initMethod = "start", destroyMethod = "stop")
MyService myService() { return new MyService(); }`,
    table: {
      headers: ['Scope', 'Annotation', 'One instance per', 'Use Case'],
      rows: [
        ['Singleton', '@Scope("singleton") (default)', 'Spring container', 'Services, Repositories'],
        ['Prototype', '@Scope("prototype")', 'Each injection/getBean call', 'Stateful objects'],
        ['Request', '@RequestScope', 'HTTP request', 'Request-specific data'],
        ['Session', '@SessionScope', 'HTTP session', 'User session data'],
        ['Application', '@ApplicationScope', 'Servlet context', 'App-wide shared state'],
      ]
    },
    note: 'Default scope is Singleton. Injecting a Prototype into a Singleton is a common bug — use ObjectProvider<MyPrototype> to get fresh instance each time.'
  },
  {
    id: '05',
    title: 'Spring Boot vs Spring Framework',
    tag: 'Foundation',
    tagColor: 'sky',
    table: {
      headers: ['Aspect', 'Spring Framework', 'Spring Boot'],
      rows: [
        ['Configuration', 'Manual XML / Java config', 'Auto-configuration based on classpath'],
        ['Server', 'External (deploy WAR to Tomcat)', 'Embedded Tomcat/Jetty/Undertow'],
        ['Dependency mgmt', 'Manual version coordination', 'Spring Boot BOM manages versions'],
        ['Starters', 'Add individual dependencies', 'spring-boot-starter-web adds all needed'],
        ['Setup time', 'Hours to configure', 'Minutes — start coding business logic'],
        ['Production', 'Requires extra setup', 'Actuator, health checks built-in'],
      ]
    },
    note: 'Spring Boot is NOT a replacement for Spring — it is Spring with sensible defaults. Every Spring Boot app IS a Spring app.'
  },
  {
    id: '06',
    title: 'Auto-Configuration & @SpringBootApplication',
    tag: 'Core',
    tagColor: 'violet',
    code: `// @SpringBootApplication = 3 annotations combined
@SpringBootApplication
// ↑ equivalent to:
@Configuration         // this class is a config source
@EnableAutoConfiguration // let Spring Boot auto-configure based on classpath
@ComponentScan          // scan this package + sub-packages for @Component etc.
public class MyApp {
  public static void main(String[] args) {
    SpringApplication.run(MyApp.class, args);
  }
}

// Auto-config examples based on classpath:
// spring-boot-starter-data-jpa    → DataSource, EntityManagerFactory auto-configured
// spring-boot-starter-security    → SecurityFilterChain with basic auth
// spring-boot-starter-cache       → CacheManager configured

// Override auto-config
@SpringBootApplication(exclude = { DataSourceAutoConfiguration.class })
public class NoDbApp {}

// See what's auto-configured:
// Run with: --debug flag → auto-configuration report in logs`,
    note: 'How auto-config works: Spring Boot reads META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports from each starter JAR and conditionally configures beans (@ConditionalOnClass, @ConditionalOnMissingBean).'
  },
  {
    id: '07',
    title: 'Core Annotations — Complete Reference',
    tag: 'Annotations',
    tagColor: 'coral',
    table: {
      headers: ['Annotation', 'Used on', 'Purpose'],
      rows: [
        ['@Component', 'Class', 'Generic Spring-managed bean'],
        ['@Service', 'Class', 'Business logic layer (semantic alias for @Component)'],
        ['@Repository', 'Class', 'Data access layer — translates DB exceptions'],
        ['@Controller', 'Class', 'MVC controller — returns view names'],
        ['@RestController', 'Class', '@Controller + @ResponseBody — returns JSON'],
        ['@Configuration', 'Class', 'Java-based config, contains @Bean methods'],
        ['@Bean', 'Method', 'Declares a Spring-managed bean in @Configuration class'],
        ['@Autowired', 'Field/Constructor/Setter', 'Inject dependency (optional if single constructor)'],
        ['@Qualifier', 'Field/Param', 'Specify which bean to inject when multiple exist'],
        ['@Primary', 'Class/Method', 'Default bean when multiple of same type exist'],
        ['@Value', 'Field', 'Inject value from properties: @Value("${app.name}")'],
        ['@Profile', 'Class/Method', 'Bean active only in specific profile'],
        ['@Conditional', 'Class/Method', 'Bean created only if condition is true'],
        ['@PostConstruct', 'Method', 'Called after bean fully initialized'],
        ['@PreDestroy', 'Method', 'Called before bean destroyed'],
        ['@Transactional', 'Class/Method', 'Wrap in DB transaction'],
        ['@Async', 'Method', 'Run method in separate thread pool'],
        ['@Scheduled', 'Method', 'Run on a schedule — cron or fixed rate'],
        ['@EventListener', 'Method', 'Listen for application events'],
        ['@Cacheable', 'Method', 'Cache return value'],
      ]
    }
  },
  {
    id: '08',
    title: 'application.properties / application.yml',
    tag: 'Config',
    tagColor: 'acid',
    code: `# application.yml — preferred for nested config
server:
  port: 8080
  servlet:
    context-path: /api

spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/mydb
    username: postgres
    password: \${DB_PASSWORD}   # from env var
  jpa:
    hibernate:
      ddl-auto: update          # create-drop | validate | none
    show-sql: false
  profiles:
    active: dev                 # active profile

app:
  jwt:
    secret: \${JWT_SECRET}
    expiration-ms: 86400000

logging:
  level:
    com.myapp: DEBUG
    org.hibernate.SQL: DEBUG

# Access in Java:
# @Value("\${app.jwt.secret}")        String secret;
# @Value("\${server.port:8080}")      int port;  // with default
# Or type-safe with @ConfigurationProperties`,
    code2: `// Type-safe configuration class
@ConfigurationProperties(prefix = "app.jwt")
@Component
class JwtProperties {
  private String secret;
  private long expirationMs;
  // getters + setters
}

// Usage
@Service
class JwtService {
  private final JwtProperties props;
  JwtService(JwtProperties props) { this.props = props; }
  String generate() { return Jwts.builder()
    .setExpiration(new Date(System.currentTimeMillis() + props.getExpirationMs()))
    .signWith(Keys.hmacShaKeyFor(props.getSecret().getBytes()))
    .compact();
  }
}`
  },
  {
    id: '09',
    title: 'Profiles — @Profile & spring.profiles.active',
    tag: 'Config',
    tagColor: 'acid',
    code: `// application-dev.yml
spring:
  datasource:
    url: jdbc:h2:mem:devdb    # in-memory for dev
  jpa:
    show-sql: true
  h2.console.enabled: true

// application-prod.yml
spring:
  datasource:
    url: \${DATABASE_URL}
  jpa:
    show-sql: false
logging:
  level:
    root: WARN

// Activate profile:
// 1. application.yml: spring.profiles.active: dev
// 2. Env var: SPRING_PROFILES_ACTIVE=prod
// 3. JVM arg: -Dspring.profiles.active=prod
// 4. Maven: mvn spring-boot:run -Dspring-boot.run.profiles=dev

// Profile-specific beans
@Configuration
class DataSourceConfig {
  @Bean @Profile("dev")
  DataSource h2DataSource() { return new EmbeddedDatabaseBuilder()
    .setType(EmbeddedDatabaseType.H2).build(); }

  @Bean @Profile("prod")
  DataSource postgresDataSource() { return DataSourceBuilder.create()
    .url(System.getenv("DATABASE_URL")).build(); }
}`
  },
  {
    id: '10',
    title: 'REST API — @RestController, @RequestMapping',
    tag: 'REST',
    tagColor: 'sky',
    code: `@RestController
@RequestMapping("/api/v1/users")
public class UserController {
  private final UserService userService;

  UserController(UserService userService) {
    this.userService = userService;
  }

  @GetMapping                          // GET /api/v1/users
  List<UserResponse> getAll() {
    return userService.findAll();
  }

  @GetMapping("/{id}")                 // GET /api/v1/users/10
  UserResponse getById(@PathVariable Long id) {
    return userService.findById(id);
  }

  @PostMapping                         // POST /api/v1/users
  @ResponseStatus(HttpStatus.CREATED)
  UserResponse create(@Valid @RequestBody CreateUserRequest req) {
    return userService.create(req);
  }

  @PutMapping("/{id}")                 // PUT /api/v1/users/10
  UserResponse update(@PathVariable Long id, @Valid @RequestBody UpdateUserRequest req) {
    return userService.update(id, req);
  }

  @DeleteMapping("/{id}")              // DELETE /api/v1/users/10
  @ResponseStatus(HttpStatus.NO_CONTENT)
  void delete(@PathVariable Long id) {
    userService.delete(id);
  }

  @GetMapping("/search")               // GET /api/v1/users/search?role=ADMIN&page=0
  Page<UserResponse> search(
    @RequestParam(required = false) String role,
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "20") int size
  ) {
    return userService.search(role, PageRequest.of(page, size));
  }
}`
  },
  {
    id: '11',
    title: 'HTTP Methods & Response Entities',
    tag: 'REST',
    tagColor: 'sky',
    code: `// ResponseEntity gives full control over status + headers + body
@PostMapping
ResponseEntity<UserResponse> create(@Valid @RequestBody CreateUserRequest req) {
  UserResponse user = userService.create(req);
  URI location = ServletUriComponentsBuilder
    .fromCurrentRequest()
    .path("/{id}")
    .buildAndExpand(user.getId())
    .toUri();
  return ResponseEntity.created(location).body(user);  // 201 + Location header
}

@GetMapping("/{id}")
ResponseEntity<UserResponse> getById(@PathVariable Long id) {
  return userService.findById(id)
    .map(ResponseEntity::ok)                  // 200
    .orElse(ResponseEntity.notFound().build()); // 404
}

@DeleteMapping("/{id}")
ResponseEntity<Void> delete(@PathVariable Long id) {
  userService.delete(id);
  return ResponseEntity.noContent().build();  // 204
}

// Adding custom headers
ResponseEntity.ok()
  .header("X-Request-Id", UUID.randomUUID().toString())
  .body(result);`
  },
  {
    id: '13',
    title: 'Exception Handling — @ControllerAdvice',
    tag: 'REST',
    tagColor: 'sky',
    code: `// Custom exceptions
class ResourceNotFoundException extends RuntimeException {
  ResourceNotFoundException(String msg) { super(msg); }
}
class ValidationException extends RuntimeException {
  Map<String, String> errors;
  ValidationException(Map<String, String> errors) {
    super("Validation failed"); this.errors = errors;
  }
}

// Standard error response
record ErrorResponse(int status, String error, String message,
                     String path, Instant timestamp) {}

@RestControllerAdvice
class GlobalExceptionHandler {

  @ExceptionHandler(ResourceNotFoundException.class)
  ResponseEntity<ErrorResponse> handleNotFound(
      ResourceNotFoundException ex, HttpServletRequest req) {
    return ResponseEntity.status(HttpStatus.NOT_FOUND)
      .body(new ErrorResponse(404, "Not Found", ex.getMessage(),
            req.getRequestURI(), Instant.now()));
  }

  @ExceptionHandler(MethodArgumentNotValidException.class)
  ResponseEntity<ErrorResponse> handleValidation(
      MethodArgumentNotValidException ex, HttpServletRequest req) {
    Map<String, String> errors = ex.getBindingResult().getFieldErrors()
      .stream().collect(Collectors.toMap(
        FieldError::getField, FieldError::getDefaultMessage));
    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
      .body(new ErrorResponse(400, "Validation Failed",
            errors.toString(), req.getRequestURI(), Instant.now()));
  }

  @ExceptionHandler(Exception.class)
  ResponseEntity<ErrorResponse> handleGeneral(Exception ex, HttpServletRequest req) {
    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
      .body(new ErrorResponse(500, "Internal Server Error",
            "Something went wrong", req.getRequestURI(), Instant.now()));
  }
}`,
    note: '@RestControllerAdvice = @ControllerAdvice + @ResponseBody. One handler catches exceptions from ALL controllers.'
  },
  {
    id: '14',
    title: 'Validation — @Valid, Bean Validation',
    tag: 'REST',
    tagColor: 'sky',
    code: `// DTO with Bean Validation constraints
record CreateUserRequest(
  @NotBlank(message = "Name is required")
  @Size(min = 2, max = 100, message = "Name must be 2-100 characters")
  String name,

  @NotBlank @Email(message = "Invalid email format")
  String email,

  @NotBlank
  @Size(min = 8, message = "Password must be at least 8 characters")
  @Pattern(regexp = ".*[A-Z].*", message = "Password must contain uppercase")
  String password,

  @NotNull @Min(value = 18, message = "Must be 18+")
  Integer age,

  @NotNull
  @Future(message = "Date must be in future")
  LocalDate expiryDate
) {}

// Controller
@PostMapping
ResponseEntity<UserResponse> create(@Valid @RequestBody CreateUserRequest req) {
  // @Valid triggers validation — invalid → MethodArgumentNotValidException
  return ResponseEntity.status(201).body(userService.create(req));
}

// Custom validator
@Constraint(validatedBy = UniqueEmailValidator.class)
@interface UniqueEmail {
  String message() default "Email already registered";
  Class<?>[] groups() default {};
  Class<? extends Payload>[] payload() default {};
}

class UniqueEmailValidator implements ConstraintValidator<UniqueEmail, String> {
  @Autowired UserRepository repo;
  public boolean isValid(String email, ConstraintValidatorContext ctx) {
    return email != null && !repo.existsByEmail(email);
  }
}`
  },
  {
    id: '15',
    title: 'Spring Data JPA — Overview',
    tag: 'JPA',
    tagColor: 'acid',
    content: 'Spring Data JPA eliminates boilerplate DAO code. Declare an interface, extend JpaRepository — Spring generates the implementation at startup.',
    code: `// Entity
@Entity
@Table(name = "users")
class User {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  Long id;

  @Column(nullable = false, unique = true, length = 255)
  String email;

  @Column(name = "full_name", nullable = false)
  String name;

  @Enumerated(EnumType.STRING)
  Role role;

  @CreationTimestamp LocalDateTime createdAt;
  @UpdateTimestamp  LocalDateTime updatedAt;

  @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
  List<Order> orders;

  @ManyToMany(fetch = FetchType.LAZY)
  @JoinTable(name = "user_roles",
    joinColumns = @JoinColumn(name = "user_id"),
    inverseJoinColumns = @JoinColumn(name = "role_id"))
  Set<Role> roles;
}`,
    table: {
      headers: ['ddl-auto value', 'Effect', 'Use In'],
      rows: [
        ['create', 'Drop + create schema on startup', 'Dev (fresh start)'],
        ['create-drop', 'Create on start, drop on shutdown', 'Tests'],
        ['update', 'Add missing columns/tables', 'Dev'],
        ['validate', 'Validate schema matches entities', 'Staging/Prod'],
        ['none', 'Do nothing', 'Prod (use Flyway/Liquibase)'],
      ]
    }
  },
  {
    id: '16',
    title: 'JPA Repositories — CrudRepository, JpaRepository',
    tag: 'JPA',
    tagColor: 'acid',
    code: `// JpaRepository extends CrudRepository extends Repository
// JpaRepository adds: findAll(Sort), findAll(Pageable), flush(), saveAndFlush()
@Repository
interface UserRepository extends JpaRepository<User, Long> {

  // Derived query methods — Spring generates SQL from method name
  Optional<User> findByEmail(String email);
  List<User> findByRoleAndActiveTrue(Role role);
  List<User> findByNameContainingIgnoreCase(String name);
  boolean existsByEmail(String email);
  long countByRole(Role role);
  void deleteByEmail(String email);

  // Pagination + Sorting
  Page<User> findByRole(Role role, Pageable pageable);
  // Usage: repo.findByRole(Role.ADMIN, PageRequest.of(0, 20, Sort.by("name")))

  // Derived method keywords:
  // findBy | readBy | queryBy | countBy | existsBy | deleteBy
  // And | Or | Between | LessThan | GreaterThan | Like | In | NotNull
  // OrderBy | Distinct | Top | First

  // Projections — return only specific fields
  @Query("SELECT new com.app.dto.UserSummary(u.id, u.name, u.email) FROM User u")
  List<UserSummary> findAllSummaries();
}`,
    note: 'Prefer JpaRepository over CrudRepository in most cases — it includes pagination. Use @Repository even though not strictly required — it enables exception translation.'
  },
  {
    id: '17',
    title: 'Custom Queries — @Query, JPQL, Native SQL',
    tag: 'JPA',
    tagColor: 'acid',
    code: `@Repository
interface UserRepository extends JpaRepository<User, Long> {

  // JPQL — uses Entity/field names, not table/column names
  @Query("SELECT u FROM User u WHERE u.email = :email AND u.active = true")
  Optional<User> findActiveByEmail(@Param("email") String email);

  // JPQL with JOIN
  @Query("SELECT u FROM User u JOIN FETCH u.orders WHERE u.id = :id")
  Optional<User> findWithOrders(@Param("id") Long id);

  // Native SQL — uses actual table/column names
  @Query(value = "SELECT * FROM users WHERE created_at > :date",
         nativeQuery = true)
  List<User> findCreatedAfter(@Param("date") LocalDateTime date);

  // Modifying query — INSERT/UPDATE/DELETE
  @Modifying
  @Transactional
  @Query("UPDATE User u SET u.active = false WHERE u.id = :id")
  int deactivateUser(@Param("id") Long id);

  // Bulk operations
  @Modifying
  @Transactional
  @Query("DELETE FROM User u WHERE u.createdAt < :date AND u.active = false")
  int deleteInactiveUsersBefore(@Param("date") LocalDateTime date);

  // Dynamic queries — use Specification
  List<User> findAll(Specification<User> spec);
}`
  },
  {
    id: '18',
    title: 'Entity Relationships — @OneToMany, @ManyToMany',
    tag: 'JPA',
    tagColor: 'acid',
    code: `// One-to-Many: User HAS orders
@Entity class User {
  @Id Long id;
  @OneToMany(mappedBy = "user",    // "user" = field in Order
             cascade = CascadeType.ALL,
             fetch = FetchType.LAZY, // load orders only when accessed
             orphanRemoval = true)   // delete Order if removed from list
  List<Order> orders = new ArrayList<>();
}

@Entity class Order {
  @Id Long id;
  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id")    // FK column in orders table
  User user;
}

// Many-to-Many: User HAS roles, Role HAS users
@Entity class User {
  @ManyToMany(fetch = FetchType.LAZY)
  @JoinTable(name = "user_roles",
    joinColumns = @JoinColumn(name = "user_id"),
    inverseJoinColumns = @JoinColumn(name = "role_id"))
  Set<Role> roles = new HashSet<>();
}

// One-to-One
@Entity class UserProfile {
  @OneToOne
  @JoinColumn(name = "user_id", referencedColumnName = "id")
  User user;
}`,
    table: {
      headers: ['FetchType', 'When data loads', 'Default for', 'Use When'],
      rows: [
        ['EAGER', 'Always with parent query', '@ManyToOne, @OneToOne', 'Always need related data'],
        ['LAZY', 'Only when accessed', '@OneToMany, @ManyToMany', 'Most cases — avoids N+1'],
      ]
    },
    note: 'N+1 Problem: loading 100 users then accessing user.getOrders() fires 100 extra queries. Fix: JOIN FETCH in @Query or use @EntityGraph.'
  },
  {
    id: '19',
    title: 'Transaction Management — @Transactional',
    tag: 'JPA',
    tagColor: 'acid',
    code: `@Service
class OrderService {

  @Transactional  // wraps entire method in DB transaction
  public Order placeOrder(CreateOrderRequest req) {
    User user = userRepo.findById(req.getUserId())
      .orElseThrow(() -> new ResourceNotFoundException("User not found"));

    // Decrement stock
    Product product = productRepo.findById(req.getProductId())
      .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    if (product.getStock() < req.getQuantity())
      throw new RuntimeException("Insufficient stock"); // triggers rollback

    product.setStock(product.getStock() - req.getQuantity());
    productRepo.save(product);

    Order order = new Order(user, product, req.getQuantity());
    return orderRepo.save(order);
    // Auto-committed on method return; rolled back on RuntimeException
  }

  @Transactional(readOnly = true)    // optimisation for reads
  public List<Order> getUserOrders(Long userId) {
    return orderRepo.findByUserId(userId);
  }

  @Transactional(
    isolation = Isolation.SERIALIZABLE,      // strictest isolation
    propagation = Propagation.REQUIRES_NEW,  // always start new tx
    rollbackFor = Exception.class,           // rollback on checked exceptions too
    timeout = 30                             // timeout in seconds
  )
  public void criticalOperation() {}
}`,
    note: '@Transactional only works on public methods called from OUTSIDE the class (proxy limitation). Self-invocation bypasses the proxy — extract to separate service if needed.'
  },
  {
    id: '20',
    title: 'Spring Security — Authentication & Authorization',
    tag: 'Security',
    tagColor: 'coral',
    code: `@Configuration
@EnableWebSecurity
class SecurityConfig {

  @Bean
  SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    return http
      .csrf(csrf -> csrf.disable())             // disable for REST APIs
      .sessionManagement(sess -> sess
        .sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // JWT = stateless
      .authorizeHttpRequests(auth -> auth
        .requestMatchers("/api/v1/auth/**").permitAll()       // public endpoints
        .requestMatchers("/api/v1/admin/**").hasRole("ADMIN") // role-based
        .requestMatchers(HttpMethod.GET, "/api/v1/products/**").permitAll()
        .anyRequest().authenticated()                         // all others require auth
      )
      .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
      .build();
  }

  @Bean
  PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder(12); // 12 rounds
  }

  @Bean
  AuthenticationManager authManager(AuthenticationConfiguration config) throws Exception {
    return config.getAuthenticationManager();
  }
}

// UserDetailsService — load user from DB
@Service
class CustomUserDetailsService implements UserDetailsService {
  @Autowired UserRepository repo;
  @Override
  public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
    User user = repo.findByEmail(email)
      .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    return new org.springframework.security.core.userdetails.User(
      user.getEmail(), user.getPassword(),
      List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()))
    );
  }
}`
  },
  {
    id: '21',
    title: 'JWT Authentication — Full Integration',
    tag: 'Security',
    tagColor: 'coral',
    code: `// JwtUtil — generate & validate tokens
@Component
class JwtUtil {
  @Value("\${app.jwt.secret}")    private String secret;
  @Value("\${app.jwt.expiration}") private long expirationMs;

  private SecretKey getKey() {
    return Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
  }

  String generateToken(String username, List<String> roles) {
    return Jwts.builder()
      .setSubject(username)
      .claim("roles", roles)
      .setIssuedAt(new Date())
      .setExpiration(new Date(System.currentTimeMillis() + expirationMs))
      .signWith(getKey(), SignatureAlgorithm.HS256)
      .compact();
  }

  String extractUsername(String token) {
    return Jwts.parserBuilder().setSigningKey(getKey()).build()
      .parseClaimsJws(token).getBody().getSubject();
  }

  boolean isTokenValid(String token) {
    try { Jwts.parserBuilder().setSigningKey(getKey()).build().parseClaimsJws(token); return true; }
    catch (JwtException e) { return false; }
  }
}

// JwtAuthFilter — validate token on every request
@Component
class JwtAuthFilter extends OncePerRequestFilter {
  @Autowired JwtUtil jwtUtil;
  @Autowired CustomUserDetailsService userDetailsService;

  @Override
  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res,
                                  FilterChain chain) throws IOException, ServletException {
    String header = req.getHeader("Authorization");
    if (header != null && header.startsWith("Bearer ")) {
      String token = header.substring(7);
      if (jwtUtil.isTokenValid(token)) {
        String username = jwtUtil.extractUsername(token);
        UserDetails userDetails = userDetailsService.loadUserByUsername(username);
        UsernamePasswordAuthenticationToken auth =
          new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
        SecurityContextHolder.getContext().setAuthentication(auth);
      }
    }
    chain.doFilter(req, res);
  }
}`
  },
  {
    id: '24',
    title: 'Spring Boot Testing — @SpringBootTest, MockMvc',
    tag: 'Testing',
    tagColor: 'violet',
    code: `// Unit test — no Spring context
@ExtendWith(MockitoExtension.class)
class UserServiceTest {
  @Mock UserRepository userRepo;
  @Mock EmailService emailService;
  @InjectMocks UserService userService;

  @Test
  void createUser_shouldSaveAndReturnUser() {
    CreateUserRequest req = new CreateUserRequest("Bharath", "b@test.com");
    User savedUser = new User(1L, "Bharath", "b@test.com");
    when(userRepo.save(any(User.class))).thenReturn(savedUser);

    UserResponse result = userService.create(req);

    assertEquals("Bharath", result.getName());
    verify(userRepo, times(1)).save(any());
    verify(emailService, times(1)).sendWelcomeEmail("b@test.com");
  }
}

// Integration test — loads full Spring context
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
class UserControllerIntegrationTest {
  @Autowired TestRestTemplate restTemplate;

  @Test
  void createUser_shouldReturn201() {
    CreateUserRequest req = new CreateUserRequest("Bharath", "b@test.com", "Pass@123");
    ResponseEntity<UserResponse> res =
      restTemplate.postForEntity("/api/v1/users", req, UserResponse.class);
    assertEquals(HttpStatus.CREATED, res.getStatusCode());
  }
}

// Slice test — only web layer
@WebMvcTest(UserController.class)
class UserControllerTest {
  @Autowired MockMvc mockMvc;
  @MockBean UserService userService;
  @Autowired ObjectMapper objectMapper;

  @Test
  void getUser_shouldReturn200() throws Exception {
    when(userService.findById(1L)).thenReturn(new UserResponse(1L, "Bharath"));
    mockMvc.perform(get("/api/v1/users/1").accept(MediaType.APPLICATION_JSON))
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.name").value("Bharath"));
  }
}`,
    note: '@WebMvcTest is fastest for controller tests — no DB. @DataJpaTest for repository tests with H2. @SpringBootTest for full integration. Use @MockBean to mock Spring beans in slice tests.'
  },
  {
    id: '25',
    title: 'Spring Actuator — Health, Metrics, Endpoints',
    tag: 'Production',
    tagColor: 'sky',
    code: `# Add to pom.xml:
# spring-boot-starter-actuator

# application.yml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,env,loggers
        # include: "*"  # expose all (dev only)
  endpoint:
    health:
      show-details: always   # show component details
  info:
    env:
      enabled: true

# Useful endpoints:
# GET /actuator/health        → { status: "UP", components: {...} }
# GET /actuator/info          → app info from application.yml
# GET /actuator/metrics       → list of metric names
# GET /actuator/metrics/jvm.memory.used
# GET /actuator/env           → all environment properties
# POST /actuator/loggers/com.myapp → change log level at runtime

info:
  app:
    name: My Spring Boot App
    version: 1.0.0
    description: REST API

# Custom health indicator
@Component
class DatabaseHealthIndicator implements HealthIndicator {
  @Autowired DataSource dataSource;
  @Override
  public Health health() {
    try (Connection c = dataSource.getConnection()) {
      c.isValid(5);
      return Health.up().withDetail("database", "reachable").build();
    } catch (SQLException e) {
      return Health.down().withDetail("error", e.getMessage()).build();
    }
  }
}`
  },
  {
    id: '27',
    title: 'Microservices with Spring Boot',
    tag: 'Microservices',
    tagColor: 'coral',
    table: {
      headers: ['Component', 'Tool', 'Purpose'],
      rows: [
        ['Service Discovery', 'Eureka (Spring Cloud Netflix)', 'Services register and find each other by name'],
        ['API Gateway', 'Spring Cloud Gateway', 'Single entry point, routing, auth, rate limiting'],
        ['Config Server', 'Spring Cloud Config', 'Centralized config for all services'],
        ['Load Balancing', 'Spring Cloud LoadBalancer', 'Client-side load balancing'],
        ['Circuit Breaker', 'Resilience4J', 'Prevent cascade failures'],
        ['Distributed Tracing', 'Micrometer + Zipkin', 'Trace requests across services'],
        ['Messaging', 'Spring AMQP (RabbitMQ) / Kafka', 'Async communication between services'],
      ]
    },
    code: `// Service-to-Service call with RestTemplate
@Service
class OrderService {
  @Autowired RestTemplate restTemplate;

  UserResponse getUser(Long userId) {
    return restTemplate.getForObject(
      "http://USER-SERVICE/api/v1/users/" + userId,  // service name from Eureka
      UserResponse.class
    );
  }
}

// Feign client (cleaner)
@FeignClient(name = "user-service")
interface UserClient {
  @GetMapping("/api/v1/users/{id}")
  UserResponse getUser(@PathVariable Long id);
}

// Circuit breaker with Resilience4J
@CircuitBreaker(name = "userService", fallbackMethod = "getUserFallback")
UserResponse getUser(Long userId) {
  return userClient.getUser(userId);
}
UserResponse getUserFallback(Long userId, Exception e) {
  return new UserResponse(userId, "Unknown User"); // graceful degradation
}`
  },
  {
    id: '28',
    title: 'Spring Boot Quick Reference & Interview Q&A',
    tag: 'Quick Ref',
    tagColor: 'violet',
    table: {
      headers: ['Question', 'Answer'],
      rows: [
        ['What is @SpringBootApplication?', '@Configuration + @EnableAutoConfiguration + @ComponentScan'],
        ['Difference: @Component vs @Service vs @Repository?', 'All register beans; @Repository adds exception translation; @Service is semantic for business layer'],
        ['What is @Transactional proxy limitation?', 'Only works on public methods called externally — self-invocation bypasses the proxy'],
        ['What is N+1 problem?', 'Loading 100 entities + accessing lazy collection = 100 extra queries. Fix: JOIN FETCH or @EntityGraph'],
        ['EAGER vs LAZY fetch?', 'EAGER: always load with parent. LAZY: load only when accessed. Default: @ManyToOne=EAGER, @OneToMany=LAZY'],
        ['How to inject different impl based on env?', '@Profile("dev") and @Profile("prod") on @Bean methods'],
        ['What is @ControllerAdvice?', 'Global exception handler — catches exceptions from all @Controller classes'],
        ['Constructor vs Field injection?', 'Constructor: immutable, testable, explicit. Field: concise but not testable without Spring'],
        ['What is ApplicationContext?', 'Spring IoC container — holds all bean definitions, performs DI, manages lifecycle'],
        ['How does auto-configuration work?', 'Spring Boot reads AutoConfiguration.imports from starter JARs and conditionally creates beans'],
      ]
    }
  },
]