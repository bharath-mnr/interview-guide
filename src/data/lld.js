export const lldTopics = [
  {
    id: '01',
    title: 'LLD vs HLD — What Interviewers Expect',
    tag: 'Foundation',
    tagColor: 'violet',
    table: {
      headers: ['Aspect', 'HLD (High Level Design)', 'LLD (Low Level Design)'],
      rows: [
        ['Focus', 'System architecture, components, services', 'Classes, methods, interfaces, DB schema'],
        ['Level', 'Bird\'s eye view', 'Ground-level implementation detail'],
        ['Output', 'Architecture diagram, tech choices', 'Class diagrams, code skeleton, patterns'],
        ['Patterns', 'Microservices, CQRS, Event Sourcing', 'SOLID, GoF Design Patterns'],
        ['Interview round', 'Senior / Staff engineers', 'SDE-1, SDE-2 (most common round)'],
      ]
    },
    content: 'LLD Interview Steps: 1) Clarify requirements (5 min) → 2) Identify entities/nouns → 3) Define relationships → 4) Apply design patterns → 5) Write class skeleton → 6) Discuss trade-offs',
    note: 'Interviewers look for: SOLID adherence, correct pattern usage, extensibility, and ability to handle edge cases — NOT perfect code.'
  },
  {
    id: '02',
    title: 'SOLID Principles — With Code',
    tag: 'Foundation',
    tagColor: 'violet',
    code: `// S — Single Responsibility
class UserService { void createUser() {} }    // user logic only
class EmailService { void sendEmail() {} }    // email logic only

// O — Open/Closed
interface Shape { double area(); }
class Circle implements Shape { public double area() { return Math.PI*r*r; } }
class Triangle implements Shape { public double area() { return 0.5*b*h; } }
// Add new shape = new class, no modification to existing

// L — Liskov Substitution
class Bird { void fly() {} }
// class Penguin extends Bird {} // VIOLATION — penguin can't fly
interface Flyable { void fly(); }  // Better: separate contract

// I — Interface Segregation
interface Printable  { void print(); }
interface Scannable  { void scan(); }
interface Faxable    { void fax(); }
// Don't force SimplePrinter to implement fax()

// D — Dependency Inversion
interface NotificationSender { void send(String msg); }
class EmailSender  implements NotificationSender { public void send(String m){} }
class SmsSender    implements NotificationSender { public void send(String m){} }
class NotificationService {
  private final NotificationSender sender; // abstraction, not concrete
  NotificationService(NotificationSender s) { this.sender = s; }
}`
  },
  {
    id: '03',
    title: 'UML Class Diagram — Notation Reference',
    tag: 'UML',
    tagColor: 'sky',
    table: {
      headers: ['Symbol', 'Meaning', 'Example'],
      rows: [
        ['+', 'public', '+name: String'],
        ['-', 'private', '-balance: double'],
        ['#', 'protected', '#id: int'],
        ['underline', 'static', 'static count: int'],
        ['italics', 'abstract', 'abstract area(): double'],
        ['──────▷', 'Inheritance (extends)', 'Dog ──────▷ Animal'],
        ['- - - -▷', 'Realization (implements)', 'Dog - - - -▷ Flyable'],
        ['──────◇', 'Aggregation (HAS-A weak)', 'Department ──────◇ Employee'],
        ['──────◆', 'Composition (HAS-A strong)', 'House ──────◆ Room'],
        ['──────', 'Association (uses)', 'Teacher ────── Student'],
      ]
    },
    note: 'In interviews, draw boxes with class name at top, fields in middle section, methods in bottom section. Show multiplicity: 1, *, 0..1, 1..*'
  },
  {
    id: '04',
    title: 'Relationships — Association, Aggregation, Composition, Inheritance',
    tag: 'UML',
    tagColor: 'sky',
    code: `// Association — A uses B, independent lifecycles
class Doctor { void treat(Patient p) {} }
class Patient {}

// Aggregation — HAS-A weak, B can exist without A
class Department {
  List<Employee> employees; // employees exist independently
  Department(List<Employee> emps) { this.employees = emps; }
}

// Composition — HAS-A strong, B cannot exist without A
class House {
  private final List<Room> rooms;
  House(int count) {
    rooms = new ArrayList<>();
    for (int i = 0; i < count; i++) rooms.add(new Room());
  }
  // Room created inside House — dies with House
}

// Inheritance — IS-A
class ElectricVehicle extends Vehicle implements Chargeable {}`,
    table: {
      headers: ['Type', 'Symbol', 'Lifecycle', 'Real Example'],
      rows: [
        ['Association', '──────', 'Independent', 'Teacher teaches Student'],
        ['Aggregation', '──────◇', 'B exists without A', 'Dept has Employees'],
        ['Composition', '──────◆', 'B dies with A', 'House has Rooms'],
        ['Inheritance', '──────▷', 'IS-A', 'Car IS-A Vehicle'],
        ['Realization', '- - - -▷', 'Implements contract', 'Car implements Drivable'],
      ]
    }
  },
  {
    id: '05',
    title: 'Creational Patterns — Singleton, Factory, Builder, Prototype',
    tag: 'Patterns',
    tagColor: 'acid',
    code: `// SINGLETON — thread-safe
class DatabaseConnection {
  private static volatile DatabaseConnection instance;
  private DatabaseConnection() {}
  public static DatabaseConnection getInstance() {
    if (instance == null) synchronized(DatabaseConnection.class) {
      if (instance == null) instance = new DatabaseConnection();
    }
    return instance;
  }
}

// FACTORY METHOD
interface Vehicle { void drive(); }
class Car  implements Vehicle { public void drive() {} }
class Bike implements Vehicle { public void drive() {} }
class VehicleFactory {
  public static Vehicle create(String type) {
    return switch (type) {
      case "car"  -> new Car();
      case "bike" -> new Bike();
      default     -> throw new IllegalArgumentException(type);
    };
  }
}

// ABSTRACT FACTORY
interface Button  { void render(); }
interface CheckBox{ void render(); }
interface UIFactory {
  Button createButton();
  CheckBox createCheckBox();
}
class WindowsUIFactory implements UIFactory { /* Windows widgets */ }
class MacUIFactory     implements UIFactory { /* Mac widgets */ }

// BUILDER — complex objects
class Pizza {
  private Pizza(Builder b) {}
  static class Builder {
    private String size, crust = "thin";
    private boolean cheese = false;
    Builder size(String s)   { this.size   = s; return this; }
    Builder crust(String c)  { this.crust  = c; return this; }
    Builder cheese(boolean b){ this.cheese = b; return this; }
    Pizza build() { return new Pizza(this); }
  }
}
Pizza p = new Pizza.Builder().size("large").cheese(true).build();

// PROTOTYPE — clone instead of new
class UserProfile implements Cloneable {
  String name; List<String> roles;
  @Override public UserProfile clone() throws CloneNotSupportedException {
    UserProfile copy = (UserProfile) super.clone();
    copy.roles = new ArrayList<>(this.roles); // deep copy list
    return copy;
  }
}`
  },
  {
    id: '06',
    title: 'Structural Patterns — Adapter, Decorator, Facade, Proxy, Composite',
    tag: 'Patterns',
    tagColor: 'acid',
    code: `// ADAPTER — make incompatible interfaces work together
interface MediaPlayer { void play(String filename); }
class VlcPlayer { void playVlc(String f) {} }
class VlcAdapter implements MediaPlayer {
  VlcPlayer vlc = new VlcPlayer();
  public void play(String f) { vlc.playVlc(f); }
}

// DECORATOR — add behaviour dynamically
interface Coffee { double cost(); }
class SimpleCoffee implements Coffee { public double cost() { return 1.0; } }
class MilkDecorator implements Coffee {
  Coffee coffee;
  MilkDecorator(Coffee c) { this.coffee = c; }
  public double cost() { return coffee.cost() + 0.5; }
}
Coffee c = new MilkDecorator(new SimpleCoffee()); // 1.5

// FACADE — simplified interface to complex subsystem
class HomeTheatreFacade {
  Amplifier amp; Projector proj; Lights lights;
  void watchMovie() {
    lights.dim(); proj.on(); amp.setVolume(5);
  }
}

// PROXY — control access / lazy loading
interface Image { void display(); }
class RealImage  implements Image { public void display() { /* load from disk */ } }
class ProxyImage implements Image {
  RealImage real; String filename;
  ProxyImage(String f) { this.filename = f; }
  public void display() {
    if (real == null) real = new RealImage(filename); // lazy init
    real.display();
  }
}

// COMPOSITE — treat individual and groups uniformly
interface FileSystemItem { void show(int indent); }
class File      implements FileSystemItem { public void show(int i) {} }
class Folder    implements FileSystemItem {
  List<FileSystemItem> children = new ArrayList<>();
  public void show(int i) { children.forEach(c -> c.show(i+2)); }
}`
  },
  {
    id: '07',
    title: 'Behavioural Patterns — Strategy, Observer, Command, State, Template',
    tag: 'Patterns',
    tagColor: 'acid',
    code: `// STRATEGY — swap algorithms at runtime
interface SortStrategy { void sort(int[] arr); }
class QuickSort  implements SortStrategy { public void sort(int[] arr) {} }
class MergeSort  implements SortStrategy { public void sort(int[] arr) {} }
class Sorter {
  private SortStrategy strategy;
  void setStrategy(SortStrategy s) { this.strategy = s; }
  void sort(int[] arr) { strategy.sort(arr); }
}

// OBSERVER — publish/subscribe
interface Observer { void update(String event); }
class EventBus {
  Map<String, List<Observer>> listeners = new HashMap<>();
  void subscribe(String event, Observer o) {
    listeners.computeIfAbsent(event, k -> new ArrayList<>()).add(o);
  }
  void publish(String event) {
    listeners.getOrDefault(event, List.of()).forEach(o -> o.update(event));
  }
}

// COMMAND — encapsulate actions as objects
interface Command { void execute(); void undo(); }
class LightOnCommand implements Command {
  Light light;
  public void execute() { light.on(); }
  public void undo()    { light.off(); }
}
class RemoteControl {
  Stack<Command> history = new Stack<>();
  void press(Command cmd) { cmd.execute(); history.push(cmd); }
  void undoLast()         { if (!history.isEmpty()) history.pop().undo(); }
}

// STATE — object changes behaviour based on state
interface VendingState { void insertCoin(); void selectItem(); void dispense(); }
class IdleState    implements VendingState { /* waiting for coin */ }
class HasCoinState implements VendingState { /* coin inserted */ }
class DispensingState implements VendingState { /* dispensing item */ }

// TEMPLATE METHOD — skeleton algorithm, subclasses fill in steps
abstract class DataMigrator {
  final void migrate() { extract(); transform(); load(); } // template
  abstract void extract();
  abstract void transform();
  abstract void load();
}`
  },
  {
    id: '08',
    title: 'LLD Problem: Parking Lot',
    tag: 'Problem',
    tagColor: 'coral',
    content: 'Design a parking lot system. Requirements: multiple levels, multiple vehicle types, ticket generation, fee calculation.',
    code: `// Entities: ParkingLot, Level, ParkingSpot, Vehicle, Ticket, FeeStrategy
enum VehicleType { MOTORCYCLE, CAR, TRUCK }
enum SpotSize    { SMALL, MEDIUM, LARGE }
enum SpotStatus  { AVAILABLE, OCCUPIED }

class Vehicle {
  String licensePlate;
  VehicleType type;
}

class ParkingSpot {
  int spotId;
  SpotSize size;
  SpotStatus status;
  Vehicle parkedVehicle;

  boolean canFit(Vehicle v) {
    return status == SpotStatus.AVAILABLE &&
      switch (v.type) {
        case MOTORCYCLE -> true;            // fits any spot
        case CAR        -> size != SpotSize.SMALL;
        case TRUCK      -> size == SpotSize.LARGE;
      };
  }
}

class Level {
  int levelNum;
  List<ParkingSpot> spots;
  Optional<ParkingSpot> findAvailableSpot(Vehicle v) {
    return spots.stream().filter(s -> s.canFit(v)).findFirst();
  }
}

class Ticket {
  String ticketId;
  Vehicle vehicle;
  ParkingSpot spot;
  LocalDateTime entryTime;
}

interface FeeStrategy { double calculate(Ticket ticket); }
class HourlyFeeStrategy implements FeeStrategy {
  double ratePerHour;
  public double calculate(Ticket t) {
    long hours = ChronoUnit.HOURS.between(t.entryTime, LocalDateTime.now());
    return Math.max(1, hours) * ratePerHour;
  }
}

class ParkingLot { // Singleton
  private static ParkingLot instance;
  List<Level> levels;
  FeeStrategy feeStrategy;

  public Ticket park(Vehicle v) {
    for (Level level : levels) {
      Optional<ParkingSpot> spot = level.findAvailableSpot(v);
      if (spot.isPresent()) {
        spot.get().status = SpotStatus.OCCUPIED;
        spot.get().parkedVehicle = v;
        return new Ticket(v, spot.get());
      }
    }
    throw new RuntimeException("Lot Full");
  }

  public double unpark(Ticket ticket) {
    ticket.spot.status = SpotStatus.AVAILABLE;
    ticket.spot.parkedVehicle = null;
    return feeStrategy.calculate(ticket);
  }
}`,
    note: 'Patterns used: Singleton (ParkingLot), Strategy (FeeStrategy), Factory (can be added for Vehicle creation). Key OCP: add new FeeStrategy without changing ParkingLot.'
  },
  {
    id: '09',
    title: 'LLD Problem: Library Management System',
    tag: 'Problem',
    tagColor: 'coral',
    code: `enum BookStatus { AVAILABLE, BORROWED, RESERVED, LOST }

class Book {
  String isbn, title, author;
  BookStatus status;
}

class Member {
  String memberId, name;
  List<Borrowing> activeBorrowings;
  int maxBorrowLimit = 5;
}

class Borrowing {
  Book book;
  Member member;
  LocalDate borrowDate;
  LocalDate dueDate;
  LocalDate returnDate;

  double calculateFine() {
    if (returnDate == null) return 0;
    long overdueDays = ChronoUnit.DAYS.between(dueDate, returnDate);
    return overdueDays > 0 ? overdueDays * 1.0 : 0; // ₹1/day
  }
}

class SearchCatalog {
  List<Book> books;
  List<Book> searchByTitle(String title) {
    return books.stream()
      .filter(b -> b.title.toLowerCase().contains(title.toLowerCase()))
      .collect(Collectors.toList());
  }
  List<Book> searchByAuthor(String author) { /* similar */ return List.of(); }
}

class LibraryService {
  Map<String, Book>    catalog    = new HashMap<>();
  Map<String, Member>  members    = new HashMap<>();
  List<Borrowing>      borrowings = new ArrayList<>();

  Borrowing borrowBook(String memberId, String isbn) {
    Member member = members.get(memberId);
    Book book = catalog.get(isbn);
    if (member.activeBorrowings.size() >= member.maxBorrowLimit)
      throw new RuntimeException("Borrow limit reached");
    if (book.status != BookStatus.AVAILABLE)
      throw new RuntimeException("Book not available");
    book.status = BookStatus.BORROWED;
    Borrowing b = new Borrowing(book, member, LocalDate.now(), LocalDate.now().plusDays(14));
    member.activeBorrowings.add(b);
    return b;
  }

  double returnBook(Borrowing borrowing) {
    borrowing.returnDate = LocalDate.now();
    borrowing.book.status = BookStatus.AVAILABLE;
    borrowing.member.activeBorrowings.remove(borrowing);
    return borrowing.calculateFine();
  }
}`,
    note: 'Patterns: Strategy for fine calculation (different policies), Observer to notify reserved members when book is returned.'
  },
  {
    id: '10',
    title: 'LLD Problem: Chess Game',
    tag: 'Problem',
    tagColor: 'coral',
    code: `enum Color { WHITE, BLACK }
enum PieceType { KING, QUEEN, ROOK, BISHOP, KNIGHT, PAWN }

abstract class Piece {
  Color color;
  int row, col;
  abstract boolean isValidMove(int toRow, int toCol, Board board);
  abstract List<int[]> getPossibleMoves(Board board);
}

class King   extends Piece {
  public boolean isValidMove(int r, int c, Board b) {
    return Math.abs(r - row) <= 1 && Math.abs(c - col) <= 1;
  }
  public List<int[]> getPossibleMoves(Board b) { return List.of(); }
}
class Queen  extends Piece { /* moves in 8 directions */ }
class Rook   extends Piece { /* moves in straight lines */ }
class Bishop extends Piece { /* moves diagonally */ }
class Knight extends Piece { /* L-shaped moves, can jump */ }
class Pawn   extends Piece { /* forward, capture diagonally */ }

class Board {
  Piece[][] grid = new Piece[8][8];
  Piece getPiece(int row, int col) { return grid[row][col]; }
  void movePiece(int fromRow, int fromCol, int toRow, int toCol) {
    Piece p = grid[fromRow][fromCol];
    grid[toRow][toCol] = p;
    grid[fromRow][fromCol] = null;
    p.row = toRow; p.col = toCol;
  }
  boolean isInBounds(int r, int c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }
}

class ChessGame {
  Board board;
  Player whitePlayer, blackPlayer;
  Player currentPlayer;
  GameStatus status;

  boolean makeMove(Player player, int fromRow, int fromCol, int toRow, int toCol) {
    if (player != currentPlayer) return false;
    Piece piece = board.getPiece(fromRow, fromCol);
    if (piece == null || piece.color != player.color) return false;
    if (!piece.isValidMove(toRow, toCol, board)) return false;
    board.movePiece(fromRow, fromCol, toRow, toCol);
    currentPlayer = (currentPlayer == whitePlayer) ? blackPlayer : whitePlayer;
    return true;
  }
}`,
    note: 'Patterns: Template Method in Piece (isValidMove defines skeleton), Factory for piece creation. Key insight: separate move validation from move execution.'
  },
  {
    id: '11',
    title: 'LLD Problem: Elevator System',
    tag: 'Problem',
    tagColor: 'coral',
    code: `enum Direction { UP, DOWN, IDLE }
enum ElevatorStatus { MOVING, IDLE, MAINTENANCE }

class ElevatorRequest {
  int floor;
  Direction direction; // external request
}

class Elevator {
  int id, currentFloor = 0;
  Direction direction = Direction.IDLE;
  ElevatorStatus status = ElevatorStatus.IDLE;
  TreeSet<Integer> upQueue   = new TreeSet<>();    // floors to visit going up
  TreeSet<Integer> downQueue = new TreeSet<>(Comparator.reverseOrder()); // going down

  void addRequest(int floor) {
    if (floor > currentFloor) upQueue.add(floor);
    else downQueue.add(floor);
  }

  void processNextFloor() {
    if (direction == Direction.UP && !upQueue.isEmpty()) {
      currentFloor = upQueue.pollFirst();
    } else if (direction == Direction.DOWN && !downQueue.isEmpty()) {
      currentFloor = downQueue.pollFirst();
    } else {
      direction = Direction.IDLE;
    }
  }

  int distanceTo(int floor) { return Math.abs(currentFloor - floor); }
}

interface ElevatorDispatcher {
  Elevator selectElevator(List<Elevator> elevators, ElevatorRequest req);
}

class NearestElevatorDispatcher implements ElevatorDispatcher {
  public Elevator selectElevator(List<Elevator> elevators, ElevatorRequest req) {
    return elevators.stream()
      .filter(e -> e.status == ElevatorStatus.IDLE)
      .min(Comparator.comparingInt(e -> e.distanceTo(req.floor)))
      .orElse(elevators.get(0));
  }
}

class ElevatorController {
  List<Elevator> elevators;
  ElevatorDispatcher dispatcher;

  void requestElevator(int floor, Direction direction) {
    ElevatorRequest req = new ElevatorRequest(floor, direction);
    Elevator e = dispatcher.selectElevator(elevators, req);
    e.addRequest(floor);
  }
}`,
    note: 'Patterns: Strategy (ElevatorDispatcher — swap SCAN/nearest-car algorithm), Observer (notify waiting passengers). SCAN algorithm: elevator services all floors in one direction before reversing.'
  },
  {
    id: '12',
    title: 'LLD Problem: Hotel Booking System',
    tag: 'Problem',
    tagColor: 'coral',
    code: `enum RoomType   { SINGLE, DOUBLE, SUITE }
enum RoomStatus { AVAILABLE, BOOKED, MAINTENANCE }
enum BookingStatus { CONFIRMED, CANCELLED, CHECKED_IN, CHECKED_OUT }

class Room {
  int roomNumber;
  RoomType type;
  RoomStatus status;
  double pricePerNight;
}

class Booking {
  String bookingId;
  Room room;
  Guest guest;
  LocalDate checkIn, checkOut;
  BookingStatus status;
  double totalPrice;

  double calcTotal() {
    return ChronoUnit.DAYS.between(checkIn, checkOut) * room.pricePerNight;
  }
}

class Hotel {
  List<Room> rooms;
  List<Booking> bookings;

  List<Room> searchAvailable(RoomType type, LocalDate in, LocalDate out) {
    return rooms.stream()
      .filter(r -> r.type == type && isAvailable(r, in, out))
      .collect(Collectors.toList());
  }

  boolean isAvailable(Room room, LocalDate in, LocalDate out) {
    return bookings.stream()
      .filter(b -> b.room.equals(room) && b.status == BookingStatus.CONFIRMED)
      .noneMatch(b -> !(out.isBefore(b.checkIn) || in.isAfter(b.checkOut)));
  }

  Booking book(Room room, Guest guest, LocalDate in, LocalDate out) {
    if (!isAvailable(room, in, out)) throw new RuntimeException("Not available");
    room.status = RoomStatus.BOOKED;
    Booking b = new Booking(room, guest, in, out);
    b.totalPrice = b.calcTotal();
    bookings.add(b);
    return b;
  }

  void cancel(Booking b) {
    b.status = BookingStatus.CANCELLED;
    b.room.status = RoomStatus.AVAILABLE;
  }
}`,
    note: 'Add: PaymentStrategy (credit card / UPI), Observer to notify guest on confirmation, Decorator for premium services (breakfast, spa).'
  },
  {
    id: '13',
    title: 'LLD Problem: ATM Machine',
    tag: 'Problem',
    tagColor: 'coral',
    code: `// State Pattern — ATM has distinct states
interface ATMState {
  void insertCard(ATM atm);
  void enterPin(ATM atm, String pin);
  void selectTransaction(ATM atm);
  void dispense(ATM atm, double amount);
  void ejectCard(ATM atm);
}

class IdleState implements ATMState {
  public void insertCard(ATM atm) { atm.setState(new CardInsertedState()); }
  public void enterPin(ATM atm, String p) { throw new IllegalStateException("Insert card first"); }
  public void selectTransaction(ATM atm)  { throw new IllegalStateException(); }
  public void dispense(ATM atm, double a) { throw new IllegalStateException(); }
  public void ejectCard(ATM atm)          { throw new IllegalStateException(); }
}

class CardInsertedState implements ATMState {
  public void insertCard(ATM atm)         { throw new IllegalStateException("Card already inserted"); }
  public void enterPin(ATM atm, String p) {
    if (atm.validatePin(p)) atm.setState(new AuthenticatedState());
    else atm.setState(new IdleState()); // eject card
  }
  public void ejectCard(ATM atm) { atm.setState(new IdleState()); }
  public void selectTransaction(ATM atm)  { throw new IllegalStateException(); }
  public void dispense(ATM atm, double a) { throw new IllegalStateException(); }
}

class AuthenticatedState implements ATMState {
  public void dispense(ATM atm, double amount) {
    if (atm.hasSufficientFunds(amount)) {
      atm.dispenseCash(amount);
      atm.setState(new IdleState());
    } else throw new RuntimeException("Insufficient funds");
  }
  // ... other methods
}

class ATM {
  ATMState currentState = new IdleState();
  CashDispenser cashDispenser;
  void setState(ATMState state) { this.currentState = state; }
  boolean validatePin(String pin) { return true; /* check bank */ }
  boolean hasSufficientFunds(double amount) { return cashDispenser.hasAmount(amount); }
  void dispenseCash(double amount) { cashDispenser.dispense(amount); }
}`,
    note: 'Patterns: State (ATM states), Chain of Responsibility (PIN validation → balance check → dispense), Observer (send SMS/email on transaction).'
  },
  {
    id: '14',
    title: 'LLD Problem: Rate Limiter',
    tag: 'Problem',
    tagColor: 'coral',
    code: `interface RateLimiter {
  boolean allowRequest(String userId);
}

// Token Bucket Algorithm
class TokenBucketRateLimiter implements RateLimiter {
  int maxTokens;
  int refillRatePerSecond;
  Map<String, Bucket> userBuckets = new ConcurrentHashMap<>();

  static class Bucket {
    double tokens;
    long lastRefillTime;
    Bucket(int maxTokens) { tokens = maxTokens; lastRefillTime = System.currentTimeMillis(); }
  }

  public synchronized boolean allowRequest(String userId) {
    Bucket bucket = userBuckets.computeIfAbsent(userId, k -> new Bucket(maxTokens));
    refill(bucket);
    if (bucket.tokens >= 1) { bucket.tokens--; return true; }
    return false;
  }

  private void refill(Bucket b) {
    long now = System.currentTimeMillis();
    double tokensToAdd = (now - b.lastRefillTime) / 1000.0 * refillRatePerSecond;
    b.tokens = Math.min(maxTokens, b.tokens + tokensToAdd);
    b.lastRefillTime = now;
  }
}

// Sliding Window Counter
class SlidingWindowRateLimiter implements RateLimiter {
  int maxRequests, windowSizeSeconds;
  Map<String, Deque<Long>> requestTimestamps = new ConcurrentHashMap<>();

  public synchronized boolean allowRequest(String userId) {
    Deque<Long> timestamps = requestTimestamps.computeIfAbsent(userId, k -> new ArrayDeque<>());
    long now = System.currentTimeMillis();
    long windowStart = now - windowSizeSeconds * 1000L;
    while (!timestamps.isEmpty() && timestamps.peekFirst() < windowStart)
      timestamps.pollFirst();
    if (timestamps.size() < maxRequests) { timestamps.addLast(now); return true; }
    return false;
  }
}

// Fixed Window Counter (simplest)
class FixedWindowRateLimiter implements RateLimiter {
  int maxRequests;
  Map<String, int[]> counters = new ConcurrentHashMap<>(); // [count, windowStart]
  public synchronized boolean allowRequest(String userId) {
    int[] data = counters.computeIfAbsent(userId, k -> new int[]{0, (int)(System.currentTimeMillis()/60000)});
    int currentWindow = (int)(System.currentTimeMillis()/60000);
    if (data[1] != currentWindow) { data[0] = 0; data[1] = currentWindow; }
    if (data[0] < maxRequests) { data[0]++; return true; }
    return false;
  }
}`,
    note: 'Strategy Pattern: Each algorithm (Token Bucket, Sliding Window, Fixed Window, Leaky Bucket) is a concrete strategy. Switch algorithms without changing client code.'
  },
  {
    id: '15',
    title: 'LLD Problem: LRU Cache',
    tag: 'Problem',
    tagColor: 'coral',
    code: `// O(1) get and put using HashMap + Doubly Linked List
class LRUCache {
  int capacity;
  Map<Integer, Node> map = new HashMap<>();
  Node head, tail; // dummy sentinels

  static class Node {
    int key, value;
    Node prev, next;
    Node(int k, int v) { key = k; value = v; }
  }

  LRUCache(int capacity) {
    this.capacity = capacity;
    head = new Node(0, 0); tail = new Node(0, 0);
    head.next = tail; tail.prev = head;
  }

  public int get(int key) {
    if (!map.containsKey(key)) return -1;
    Node node = map.get(key);
    moveToFront(node);  // mark as recently used
    return node.value;
  }

  public void put(int key, int value) {
    if (map.containsKey(key)) {
      map.get(key).value = value;
      moveToFront(map.get(key));
    } else {
      if (map.size() == capacity) {
        Node lru = tail.prev;   // least recently used
        remove(lru);
        map.remove(lru.key);
      }
      Node node = new Node(key, value);
      addToFront(node);
      map.put(key, node);
    }
  }

  private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }
  private void addToFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }
  private void moveToFront(Node n) { remove(n); addToFront(n); }
}`,
    note: 'Time: O(1) for both get and put. Space: O(capacity). In production: use LinkedHashMap with accessOrder=true for simpler implementation.'
  },
  {
    id: '16',
    title: 'LLD Problem: Vending Machine',
    tag: 'Problem',
    tagColor: 'coral',
    code: `// State Pattern
interface VendingMachineState {
  void insertCoin(VendingMachine vm, double amount);
  void selectItem(VendingMachine vm, String code);
  void dispenseItem(VendingMachine vm);
  void returnCoins(VendingMachine vm);
}

class IdleState implements VendingMachineState {
  public void insertCoin(VendingMachine vm, double amount) {
    vm.addBalance(amount);
    vm.setState(new HasMoneyState());
    System.out.println("Inserted: " + amount + ", Balance: " + vm.getBalance());
  }
  public void selectItem(VendingMachine vm, String code)  { System.out.println("Insert coin first"); }
  public void dispenseItem(VendingMachine vm)             { System.out.println("Insert coin first"); }
  public void returnCoins(VendingMachine vm)              { System.out.println("No coins to return"); }
}

class HasMoneyState implements VendingMachineState {
  public void insertCoin(VendingMachine vm, double amt) { vm.addBalance(amt); }
  public void selectItem(VendingMachine vm, String code) {
    Item item = vm.getItem(code);
    if (item == null) { System.out.println("Item not found"); return; }
    if (item.price > vm.getBalance()) { System.out.println("Insufficient balance"); return; }
    vm.setSelectedItem(item);
    vm.setState(new DispensingState());
    vm.dispenseItem();
  }
  public void returnCoins(VendingMachine vm) { vm.refund(); vm.setState(new IdleState()); }
  public void dispenseItem(VendingMachine vm) { System.out.println("Select item first"); }
}

class VendingMachine {
  VendingMachineState state = new IdleState();
  Map<String, Item> inventory = new HashMap<>();
  double balance;
  Item selectedItem;
  void setState(VendingMachineState s) { this.state = s; }
  void insertCoin(double amt)  { state.insertCoin(this, amt); }
  void selectItem(String code) { state.selectItem(this, code); }
  void dispenseItem()          { state.dispenseItem(this); }
  void returnCoins()           { state.returnCoins(this); }
}`
  },
  {
    id: '17',
    title: 'LLD Problem: Ride-Sharing (Uber/Ola)',
    tag: 'Problem',
    tagColor: 'coral',
    code: `enum RideStatus  { REQUESTED, ACCEPTED, IN_PROGRESS, COMPLETED, CANCELLED }
enum DriverStatus{ AVAILABLE, ON_TRIP, OFFLINE }

class Location { double lat, lng; }
class Driver {
  String driverId, name;
  Location location;
  DriverStatus status;
  Vehicle vehicle;
  double rating;
}
class Rider  { String riderId, name; double rating; }

class Ride {
  String rideId;
  Rider rider;
  Driver driver;
  Location pickup, dropoff;
  RideStatus status;
  double fare;
  LocalDateTime startTime, endTime;
}

interface DriverMatcher {
  Optional<Driver> match(List<Driver> available, Location pickup);
}
class NearestDriverMatcher implements DriverMatcher {
  public Optional<Driver> match(List<Driver> drivers, Location pickup) {
    return drivers.stream()
      .filter(d -> d.status == DriverStatus.AVAILABLE)
      .min(Comparator.comparingDouble(d -> distance(d.location, pickup)));
  }
  double distance(Location a, Location b) {
    return Math.sqrt(Math.pow(a.lat - b.lat, 2) + Math.pow(a.lng - b.lng, 2));
  }
}

interface FarePricing { double calculate(Location from, Location to, String rideType); }
class SurgeAwarePricing implements FarePricing {
  double baseFare, perKm, surgeMultiplier;
  public double calculate(Location from, Location to, String type) {
    double distance = new NearestDriverMatcher().distance(from, to);
    return (baseFare + distance * perKm) * surgeMultiplier;
  }
}

class RideService {
  DriverMatcher matcher;
  FarePricing pricing;
  List<Driver> drivers;

  Ride requestRide(Rider rider, Location pickup, Location dropoff) {
    Driver driver = matcher.match(drivers, pickup)
      .orElseThrow(() -> new RuntimeException("No drivers available"));
    driver.status = DriverStatus.ON_TRIP;
    Ride ride = new Ride(rider, driver, pickup, dropoff);
    ride.fare = pricing.calculate(pickup, dropoff, "standard");
    notifyDriver(driver, ride);
    return ride;
  }
}`,
    note: 'Patterns: Strategy (DriverMatcher, FarePricing), Observer (notify driver/rider on status change), State (Ride lifecycle).'
  },
  {
    id: '19',
    title: 'LLD Problem: Notification System',
    tag: 'Problem',
    tagColor: 'coral',
    code: `// Observer + Strategy + Builder
enum NotificationType { EMAIL, SMS, PUSH, SLACK }
enum Priority { LOW, MEDIUM, HIGH, CRITICAL }

class Notification {
  String id, userId, subject, body;
  NotificationType type;
  Priority priority;
  Map<String, String> metadata;
  // Builder pattern
  static class Builder {
    String userId, subject, body;
    NotificationType type = NotificationType.EMAIL;
    Priority priority = Priority.MEDIUM;
    Builder to(String userId)          { this.userId  = userId;  return this; }
    Builder subject(String s)          { this.subject = s;       return this; }
    Builder body(String b)             { this.body    = b;       return this; }
    Builder type(NotificationType t)   { this.type    = t;       return this; }
    Builder priority(Priority p)       { this.priority = p;      return this; }
    Notification build()               { return new Notification(this); }
  }
}

interface NotificationChannel {
  boolean send(Notification n);
  NotificationType getType();
}
class EmailChannel implements NotificationChannel {
  public boolean send(Notification n) { /* call SMTP */ return true; }
  public NotificationType getType() { return NotificationType.EMAIL; }
}
class SmsChannel implements NotificationChannel {
  public boolean send(Notification n) { /* call Twilio */ return true; }
  public NotificationType getType() { return NotificationType.SMS; }
}

class NotificationRouter {
  Map<NotificationType, NotificationChannel> channels = new HashMap<>();
  void register(NotificationChannel channel) {
    channels.put(channel.getType(), channel);
  }
  boolean route(Notification n) {
    NotificationChannel ch = channels.get(n.type);
    if (ch == null) throw new RuntimeException("No channel for " + n.type);
    return ch.send(n);
  }
}

class NotificationService {
  NotificationRouter router;
  Queue<Notification> queue = new PriorityQueue<>(
    Comparator.comparingInt(n -> -n.priority.ordinal()) // high priority first
  );
  void send(Notification n)  { queue.offer(n); }
  void processQueue() {
    while (!queue.isEmpty()) { router.route(queue.poll()); }
  }
}`,
    note: 'Patterns: Strategy (channel selection), Builder (Notification), Observer (user subscribes to notification events), Chain of Responsibility (retry logic).'
  },
  {
    id: '22',
    title: 'Concurrency in LLD — Thread Safety Patterns',
    tag: 'Advanced',
    tagColor: 'violet',
    code: `// 1. Synchronized Singleton
class Config {
  private static volatile Config instance;
  private Config() {}
  public static Config getInstance() {
    if (instance == null) synchronized(Config.class) {
      if (instance == null) instance = new Config();
    }
    return instance;
  }
}

// 2. Thread-safe Cache with ReadWriteLock
class ThreadSafeCache<K,V> {
  private final Map<K,V> cache = new HashMap<>();
  private final ReadWriteLock lock = new ReentrantReadWriteLock();

  public V get(K key) {
    lock.readLock().lock();
    try { return cache.get(key); }
    finally { lock.readLock().unlock(); }
  }
  public void put(K key, V value) {
    lock.writeLock().lock();
    try { cache.put(key, value); }
    finally { lock.writeLock().unlock(); }
  }
}

// 3. Producer-Consumer with BlockingQueue
class OrderProcessor {
  BlockingQueue<Order> queue = new LinkedBlockingQueue<>(100);
  void produce(Order order) throws InterruptedException {
    queue.put(order);           // blocks if full
  }
  void consume() throws InterruptedException {
    Order order = queue.take(); // blocks if empty
    processOrder(order);
  }
}

// 4. Atomic operations
class RequestCounter {
  AtomicInteger count = new AtomicInteger(0);
  void increment() { count.incrementAndGet(); }
  int get() { return count.get(); }
}`,
    note: 'Key rules: prefer ConcurrentHashMap over synchronized HashMap; use AtomicInteger for simple counters; ReadWriteLock for read-heavy caches; BlockingQueue for producer-consumer.'
  },
  {
    id: '23',
    title: 'Database Design in LLD',
    tag: 'Advanced',
    tagColor: 'violet',
    table: {
      headers: ['Entity', 'Key Fields', 'Relationships'],
      rows: [
        ['User', 'id, email, password_hash, created_at', 'One-to-many: Orders, Bookings'],
        ['Product', 'id, name, price, stock, category_id', 'Many-to-one: Category'],
        ['Order', 'id, user_id, status, total, created_at', 'Many-to-one: User; One-to-many: OrderItems'],
        ['OrderItem', 'id, order_id, product_id, qty, price', 'Many-to-one: Order, Product'],
        ['Booking', 'id, user_id, room_id, check_in, check_out, status', 'Many-to-one: User, Room'],
      ]
    },
    code: `// JPA Entities pattern for LLD
@Entity
@Table(name = "orders")
class Order {
  @Id @GeneratedValue Long id;
  @ManyToOne @JoinColumn(name = "user_id") User user;
  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
  List<OrderItem> items;
  @Enumerated(EnumType.STRING) OrderStatus status;
  LocalDateTime createdAt;
  double total;
}

// Index design
// CREATE INDEX idx_orders_user_id ON orders(user_id);
// CREATE INDEX idx_bookings_dates ON bookings(check_in, check_out);
// Composite index for range queries on dates`,
    note: 'LLD database tips: always add created_at/updated_at; use ENUM for status fields; index foreign keys and frequently queried columns; use soft delete (deleted_at IS NULL) instead of hard delete.'
  },
  {
    id: '26',
    title: 'LLD Interview Approach — Step-by-Step Method',
    tag: 'Strategy',
    tagColor: 'acid',
    table: {
      headers: ['Step', 'Action', 'Time', 'Output'],
      rows: [
        ['1', 'Clarify Requirements — ask functional + non-functional questions', '3-5 min', 'Scope boundaries'],
        ['2', 'Identify Core Entities — nouns from requirements', '2-3 min', 'Entity list'],
        ['3', 'Define Relationships — IS-A vs HAS-A', '3-4 min', 'UML diagram sketch'],
        ['4', 'Identify Design Patterns — which fit naturally', '2-3 min', 'Pattern list'],
        ['5', 'Write Class Skeleton — interfaces first, then implementations', '10-15 min', 'Working code'],
        ['6', 'Handle Edge Cases — null, concurrency, validation', '3-5 min', 'Robust design'],
        ['7', 'Discuss Trade-offs — extensibility vs simplicity', '2-3 min', 'Maturity signal'],
      ]
    },
    content: 'Key questions to ask: What are the core use cases? How many users / requests? Any concurrency requirements? What should be extensible in the future?',
    note: 'Signal intelligence: mention SOLID violations proactively before the interviewer does. Say "I kept FeeStrategy as an interface so we can add DailyRate or MonthlyRate without modifying ParkingLot."'
  },
  {
    id: '27',
    title: 'Common LLD Mistakes to Avoid',
    tag: 'Strategy',
    tagColor: 'acid',
    table: {
      headers: ['Mistake', 'Why Bad', 'Fix'],
      rows: [
        ['God class', 'One class does everything — impossible to maintain', 'SRP: split by responsibility'],
        ['Skipping interfaces', 'Tight coupling, hard to extend', 'Always code to interface, not implementation'],
        ['Public mutable fields', 'No encapsulation, any code can break invariants', 'Private fields + validated setters'],
        ['Ignoring edge cases', 'Shows shallow thinking', 'Ask: what if null? what if concurrent? what if full?'],
        ['No design patterns', 'Reinventing the wheel', 'Identify at least 1-2 patterns per problem'],
        ['Over-engineering', 'Too many patterns for a simple problem', 'Keep it simple, add patterns when justified'],
        ['Forgetting equals/hashCode', 'Breaks HashMap, HashSet, contains()', 'Override both when using in collections'],
        ['Static state', 'Not thread-safe, hard to test', 'Use instance variables or thread-safe structures'],
      ]
    }
  },
  {
    id: '28',
    title: 'LLD Quick Reference & Pattern Cheatsheet',
    tag: 'Quick Ref',
    tagColor: 'coral',
    table: {
      headers: ['Problem', 'Key Patterns', 'Core Classes'],
      rows: [
        ['Parking Lot', 'Singleton, Strategy, Factory', 'ParkingLot, Level, ParkingSpot, Ticket, FeeStrategy'],
        ['Library System', 'Strategy, Observer', 'Book, Member, Borrowing, LibraryService, SearchCatalog'],
        ['Chess', 'Template Method, Factory', 'Piece (abstract), Board, ChessGame, Player'],
        ['Elevator', 'Strategy, Observer, SCAN', 'Elevator, ElevatorController, ElevatorDispatcher'],
        ['ATM', 'State, Chain of Responsibility', 'ATM, ATMState, CashDispenser'],
        ['Rate Limiter', 'Strategy', 'RateLimiter interface, TokenBucket, SlidingWindow'],
        ['LRU Cache', 'None (Data Structure)', 'LRUCache, Node (doubly linked list), HashMap'],
        ['Vending Machine', 'State', 'VendingMachine, VendingState, Item'],
        ['Ride Sharing', 'Strategy, Observer, State', 'RideService, DriverMatcher, FarePricing, Ride'],
        ['Notification', 'Strategy, Observer, Builder', 'NotificationService, NotificationChannel, Router'],
      ]
    },
    note: 'Pattern selection heuristic: behaviour that changes → Strategy; multiple states → State; one-to-many updates → Observer; complex creation → Builder/Factory; add behaviour without subclassing → Decorator.'
  },
]