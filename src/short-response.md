# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

**Composition** is a **Has** relationship

**Inheritance** is a **Is** relationship

1. **Inheritance**: `House` **has many** `Rooms`
2. **Composition**: `Bicycle` **is a type of** `Vehicle`
3. **Composition**: `School` **has many** `Teacher`
4. **Inheritance**: `Peguin` **is a type of** `Bird`
5. **Inhertiance**: `Order` **has 1 or many** `OrderItem`
6. **Composition**: `CheckingAccount` **is a type of** `BankAccount`

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) The purpose of creating a **private property** is to **maintain data intergrity**. It allows the data to be **encapsulated and protected** from manipulation that could break the system.

b) The `books` and `checkedOut` arrays are private to **maintain data integrity**. If they were public, they could be easily manipulated, breaking the system. For example, someone could add `books` without proper tracking or delete all books with `library.books = []`. Private fields force users to go through **controlled methods** that maintain consistency. The `name` is public because changing it doesn't affect the library's **core functionality**.

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: "withdrawal", amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000; // Uh oh! Anyone can modify the balance directly
account.transactions = []; // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:

- Private properties where appropriate
- Getter methods to access private data
- Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a)
Two properties that should be private are `#balance` and `#transactions.` These properties should be **private** because we want to **protect** this data from being **changed** or **accessed** directly. By hiding them, we ensure the balance can only be updated through our conditions, like checking for enough funds, and prevent anyone from **manually altering** the transaction history. This keeps the account's data **accurate** and **secure**.

b)

```js
class BankAccount {
  #balance;
  #transactions;
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  get balance() {
    return this.#balance;
  }

  get transactions() {
    return [...this.#transactions];
  }

  deposit(amount) {
    this.#balance += amount;
    this.#transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    if (amount <= 0) {
      console.error("Withdraw amount must be more than $0.");
      return;
    }
    if (amount > this.#balance) {
      console.error("Insufficient funds.");
      return;
    }
    this.#balance -= amount;
    this.#transactions.push({ type: "withdrawal", amount });
  }
}
```

c) The original withdraw method lacked validation, leading to two main flaws:

**Overdrafts**: It didn't check if the balance had **sufficient funds**, allowing accounts to reach negative values.

**Change amount**: It didn't verify if the amount was positive. Since subtracting a negative number equals addition _for example:_ (10−(−5)=15), a user could **"withdraw"** a **negative** amount to effectively deposit money.
