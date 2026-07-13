import { Semester, Subject } from "../types";

export const sem3Subjects: Subject[] = [
  {
    id: "dsa",
    code: "PCCST303",
    name: "Data Structures and Algorithms",
    credits: 4,
    difficulty: "Hard",
    completionRate: 60,
    modules: [
      {
        number: 1,
        title: "Basic Concepts & Linear Data Structures",
        topics: [
          {
            id: "dsa-m1-t1",
            name: "Performance Analysis",
            description: "Time & Space Complexity, Asymptotic Notations (Big-O, Omega, Theta) to measure performance.",
            readContent: "Performance analysis of algorithms measures time and space resource usage. Asymptotic notations describe the limiting behavior as the input size grows. Big-O represents the upper bound (worst-case), Omega represents the lower bound (best-case), and Theta represents the tight bound (average-case). For example, finding an item in a linear search has a time complexity of O(n)."
          },
          {
            id: "dsa-m1-t2",
            name: "Stacks and Queues",
            description: "Implementation of Stacks, Multi-Stacks, Queues, Circular Queues, and Double Ended Queues (DEQUE).",
            readContent: "A Stack is a Last-In-First-Out (LIFO) data structure supporting push and pop operations. A Queue is a First-In-First-Out (FIFO) structure. Circular Queues avoid memory waste by connecting the last position back to the first. Double-Ended Queues (DEQUE) allow insertion and deletion from both ends.",
            animationId: "stack_queue"
          },
          {
            id: "dsa-m1-t3",
            name: "Expression Evaluation",
            description: "Infix to Postfix conversion and evaluating Postfix expressions using stacks.",
            readContent: "Infix expressions are human-readable (e.g., A + B). Compilers parse them by converting them to Postfix (e.g., AB+) or Prefix (+AB) expressions using stack data structures, which eliminates the need for operator precedence parentheses. Postfix evaluation traverses from left to right, pushing operands to the stack and popping them when an operator is encountered."
          }
        ]
      },
      {
        number: 2,
        title: "Linked Lists & Memory Management",
        topics: [
          {
            id: "dsa-m2-t1",
            name: "Singly & Doubly Linked Lists",
            description: "Structure and operations of Singly, Doubly, and Circular Linked Lists.",
            readContent: "A Linked List is a dynamic collection of nodes where each node contains data and references (pointers). Singly linked lists point forward. Doubly linked lists have prev and next pointers for bidirectional traversal. Circular lists connect the last node back to the head node.",
            animationId: "linkedlist"
          },
          {
            id: "dsa-m2-t2",
            name: "Memory Allocation Schemes",
            description: "First-fit, Best-fit, and Worst-fit dynamic memory allocation schemes.",
            readContent: "First-Fit allocates the first available memory block large enough. Best-Fit searches the entire list to find the block closest in size, minimizing wasted block residue. Worst-Fit allocates the largest available block, aiming to leave a usable remnant, but often increases fragmentation.",
            animationId: "memory"
          }
        ]
      },
      {
        number: 3,
        title: "Trees and Graphs",
        topics: [
          {
            id: "dsa-m3-t1",
            name: "Binary Trees & Traversals",
            description: "Representation, types, properties, and traversals (Inorder, Preorder, Postorder).",
            readContent: "A Binary Tree is a hierarchical structure where each node has at most two children. Tree traversals are systematic ways to visit nodes: Inorder (Left, Root, Right), Preorder (Root, Left, Right), and Postorder (Left, Right, Root)."
          },
          {
            id: "dsa-m3-t2",
            name: "Binary Search Trees (BST)",
            description: "Creation, search, insertion, deletion, and height balancing concepts.",
            readContent: "A Binary Search Tree maintains a key ordering where the left subtree contains keys smaller than the node, and the right subtree contains keys larger than the node. This enables O(log n) average-time search, insertion, and deletion."
          }
        ]
      },
      {
        number: 4,
        title: "Sorting, Searching & Hashing",
        topics: [
          {
            id: "dsa-m4-t1",
            name: "Sorting Algorithms",
            description: "Selection, Insertion, Quick, Merge, Heap, and Radix Sort algorithms.",
            readContent: "Sorting arranges elements in a specified order. Quick Sort and Merge Sort utilize the divide-and-conquer paradigm. Heap Sort utilizes a binary heap data structure. Merge sort is stable and guarantees O(n log n) time but requires extra space, while Quick Sort is in-place but has a worst-case of O(n²).",
            animationId: "bubblesort"
          },
          {
            id: "dsa-m4-t2",
            name: "Hashing & Collision Resolution",
            description: "Hash functions, collision resolution via Linear Probing, Quadratic Probing, and Open Hashing.",
            readContent: "Hashing maps arbitrary key sizes to fixed array indices using a hash function. Collisions occur when multiple keys map to the same index. Closed addressing (Open Hashing / Chaining) maintains linked lists at indices. Open addressing (Linear Probing, Quadratic Probing, Double Hashing) searches for alternative vacant slots in the table."
          }
        ]
      }
    ],
    labs: [
      {
        id: 1,
        title: "Sparse Polynomial Addition using Arrays",
        difficulty: "Medium",
        estimatedTime: "2 Hours",
        objectives: [
          "Represent sparse polynomials compactly in an array",
          "Perform addition on represented polynomials",
          "Analyze the time and space complexity of the array storage"
        ],
        requirements: ["Knowledge of standard arrays", "Iteration loops in C/C++"],
        code: `#include <stdio.h>

struct Term {
    int coeff;
    int exp;
};

void addPolynomials(struct Term p1[], int t1, struct Term p2[], int t2, struct Term r[]) {
    int i = 0, j = 0, k = 0;
    while(i < t1 && j < t2) {
        if(p1[i].exp == p2[j].exp) {
            r[k].coeff = p1[i].coeff + p2[j].coeff;
            r[k].exp = p1[i].exp;
            i++; j++; k++;
        } else if(p1[i].exp > p2[j].exp) {
            r[k] = p1[i];
            i++; k++;
        } else {
            r[k] = p2[j];
            j++; k++;
        }
    }
    while(i < t1) r[k++] = p1[i++];
    while(j < t2) r[k++] = p2[j++];
}`,
        language: "C",
        visualExplanation: "Terms are placed side-by-side in memory sorted by exponent descending. Pointers i and j walk through polynomials. Adding matching exponents combines their coefficients. Non-matching exponents are copied directly into the result array.",
        vivaQuestions: [
          {
            question: "What is a sparse polynomial?",
            answer: "A polynomial where most of the potential terms have a coefficient of zero, meaning we only need to store non-zero terms to save space."
          },
          {
            question: "What is the time complexity of adding two represented polynomials?",
            answer: "O(t1 + t2) where t1 and t2 are the number of non-zero terms in both polynomials respectively."
          }
        ],
        marksDistribution: [
          { item: "Algorithm & Logic Design", marks: 10 },
          { item: "Execution & Coding", marks: 15 },
          { item: "Output and Verification", marks: 10 },
          { item: "Viva Voce", marks: 10 },
          { item: "Record Maintenance", marks: 5 }
        ],
        commonErrors: [
          "Incorrect index increment during exponent equality addition.",
          "Missing remaining terms when one polynomial ends before the other."
        ]
      },
      {
        id: 2,
        title: "Browser Navigation Simulation with Doubly Linked Lists",
        difficulty: "Hard",
        estimatedTime: "3 Hours",
        objectives: [
          "Understand bidirectional traversals",
          "Implement Back and Forward browser behaviors",
          "Handle insertion of new history URLs, dropping forward paths"
        ],
        requirements: ["Knowledge of pointers", "Dynamic memory allocation in C"],
        code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Node {
    char url[100];
    struct Node* prev;
    struct Node* next;
};

struct Node* current = NULL;

void visit(const char* newUrl) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    strcpy(newNode->url, newUrl);
    newNode->next = NULL;
    
    if (current == NULL) {
        newNode->prev = NULL;
        current = newNode;
    } else {
        // Clear any forward history
        struct Node* temp = current->next;
        while(temp) {
            struct Node* nextNode = temp->next;
            free(temp);
            temp = nextNode;
        }
        current->next = newNode;
        newNode->prev = current;
        current = newNode;
    }
    printf("Visited: %s\\n", current->url);
}

void goBack() {
    if (current && current->prev) {
        current = current->prev;
        printf("Back to: %s\\n", current->url);
    } else {
        printf("No backward history\\n");
    }
}

void goForward() {
    if (current && current->next) {
        current = current->next;
        printf("Forward to: %s\\n", current->url);
    } else {
        printf("No forward history\\n");
    }
}`,
        language: "C",
        visualExplanation: "Each website is represented as a Node with a URL. Pointers link forward (next) and backward (prev). Visiting a new page deletes any forward paths since you branched, dynamically creating a new branch in your browsing tree.",
        vivaQuestions: [
          {
            question: "Why use a Doubly Linked List for browser navigation?",
            answer: "Because navigation is symmetric (Backward and Forward). A Doubly Linked List supports O(1) step operations in both directions."
          },
          {
            question: "What happens to the forward history when we visit a new URL after going back?",
            answer: "The forward nodes are deallocated (freed) from dynamic memory and current->next is updated to point to the new node."
          }
        ],
        marksDistribution: [
          { item: "Algorithm & Logic Design", marks: 10 },
          { item: "Execution & Coding", marks: 15 },
          { item: "Output and Verification", marks: 10 },
          { item: "Viva Voce", marks: 10 },
          { item: "Record Maintenance", marks: 5 }
        ],
        commonErrors: [
          "Memory leaks due to not freeing forward history nodes.",
          "Null pointer exceptions when checking current->prev or current->next without safety guards."
        ]
      }
    ],
    pyqs: [
      {
        question: "Explain the operations on Circular Queues using arrays. Derive the conditions for Queue Full and Queue Empty.",
        year: "December 2024",
        marks: 9,
        frequency: 5,
        moduleNumber: 1,
        solution: "In a Circular Queue, elements are arranged in a circular format. Queue Empty condition: front == -1. Queue Full condition: (rear + 1) % size == front. Enqueue: rear = (rear + 1) % size; q[rear] = item; if front == -1 set front = 0. Dequeue: item = q[front]; if front == rear reset both front and rear to -1; else front = (front + 1) % size."
      },
      {
        question: "Write an algorithm to sort a list of elements using Merge Sort. Trace the algorithm with array [24, 9, 29, 14, 19, 27].",
        year: "May 2024",
        marks: 9,
        frequency: 4,
        moduleNumber: 4,
        solution: "Merge Sort recursively splits the array into two halves until single-element sub-arrays are reached, then merges them back in sorted order. Splitting [24, 9, 29, 14, 19, 27] yields [24, 9, 29] and [14, 19, 27]. Further splits and sorted merges result in [9, 24, 29] and [14, 19, 27]. The final merge returns [9, 14, 19, 24, 27, 29]. Time complexity is O(n log n) in all cases."
      }
    ]
  },
  {
    id: "oop",
    code: "PBCST304",
    name: "Object Oriented Programming (Java)",
    credits: 4,
    difficulty: "Medium",
    completionRate: 68,
    modules: [
      {
        number: 1,
        title: "Introduction to Java & OOP Concepts",
        topics: [
          {
            id: "oop-m1-t1",
            name: "JVM and JRE",
            description: "Understand the Java Virtual Machine structure and bytecode execution model.",
            readContent: "Java uses a write-once, run-anywhere (WORA) philosophy. Code is compiled into platform-independent bytecode (.class file) by the java compiler (javac). The JVM then interprets or compiles (JIT) this bytecode into machine code for the host CPU. JRE includes the JVM, core libraries, and supporting files."
          },
          {
            id: "oop-m1-t2",
            name: "Abstraction & Encapsulation",
            description: "Hiding complexity (Abstraction) and bundle data/methods securely (Encapsulation).",
            readContent: "Encapsulation bundles class variables and methods, limiting outer direct access via access modifiers (private, protected, public). Abstraction exposes only core features while hiding implementation details, achieved using abstract classes and interfaces."
          }
        ]
      },
      {
        number: 2,
        title: "Inheritance & Polymorphism",
        topics: [
          {
            id: "oop-m2-t1",
            name: "Polymorphism Types",
            description: "Compile-time (Method Overloading) vs Runtime (Method Overriding) polymorphism.",
            readContent: "Method overloading is compile-time (static) polymorphism, where methods share names but have different parameters. Method overriding is runtime (dynamic) polymorphism, where a subclass overrides a superclass method, resolved at runtime using Dynamic Method Dispatch."
          },
          {
            id: "oop-m2-t2",
            name: "Inheritance & Super",
            description: "Extending classes, Types of Inheritance in Java, and the 'super' keyword.",
            readContent: "Java supports Single, Multilevel, and Hierarchical inheritance, but prohibits Multiple inheritance for classes to avoid diamond ambiguity (solved via interfaces). The 'super' keyword references the immediate parent class constructors, variables, or overridden methods."
          }
        ]
      }
    ],
    labs: [
      {
        id: 1,
        title: "Demonstrate Runtime Polymorphism (Dynamic Method Dispatch)",
        difficulty: "Easy",
        estimatedTime: "1 Hour",
        objectives: [
          "Understand method overriding",
          "Expose base class reference pointing to child class objects",
          "Demonstrate dynamic lookup of overridden functions"
        ],
        requirements: ["JDK 11+", "Java compiler"],
        code: `class Shape {
    void draw() {
        System.out.println("Drawing generic shape");
    }
}

class Circle extends Shape {
    @Override
    void draw() {
        System.out.println("Drawing a Circle");
    }
}

class Square extends Shape {
    @Override
    void draw() {
        System.out.println("Drawing a Square");
    }
}

public class Main {
    public static void main(String[] args) {
        Shape ref; // Parent reference
        
        ref = new Circle();
        ref.draw(); // Calls Circle's draw()
        
        ref = new Square();
        ref.draw(); // Calls Square's draw()
    }
}`,
        language: "Java",
        visualExplanation: "A Shape pointer variables 'ref' is declared. At runtime, we assign different objects (Circle and Square) to this same reference. Dynamic Method Dispatch inspects the actual object type during execution, not the reference type, routing calls appropriately.",
        vivaQuestions: [
          {
            question: "What is Dynamic Method Dispatch?",
            answer: "It is the mechanism by which a call to an overridden method is resolved at runtime rather than compile time."
          },
          {
            question: "Why can't we override static methods?",
            answer: "Overriding is resolved at runtime based on the object instance. Static methods are bound statically at compile-time to classes, not instances."
          }
        ],
        marksDistribution: [
          { item: "UML Class Diagrams", marks: 5 },
          { item: "Correct Implementation", marks: 15 },
          { item: "Output Accuracy", marks: 10 },
          { item: "Viva Questions", marks: 10 }
        ],
        commonErrors: [
          "Trying to declare parent references for unrelated types.",
          "Omiting parent method definition or signatures, failing compiler override checks."
        ]
      }
    ],
    pyqs: [
      {
        question: "Explain Dynamic Method Dispatch in Java. How is it used to achieve runtime polymorphism?",
        year: "June 2024",
        marks: 6,
        frequency: 5,
        moduleNumber: 2,
        solution: "Dynamic Method Dispatch is Java's runtime method override resolver. When an overridden method is invoked through a superclass reference, Java determines which version of the method to execute based on the actual object being referred to. This enables polymorphism, as parent references can adapt dynamically to represent any specialized subclass behaviors dynamically."
      }
    ]
  }
];

export const sem4Subjects: Subject[] = [
  {
    id: "dbms",
    code: "PCCST402",
    name: "Database Management Systems",
    credits: 4,
    difficulty: "Medium",
    completionRate: 50,
    modules: [
      {
        number: 1,
        title: "Relational Model & Normalization",
        topics: [
          {
            id: "dbms-m1-t1",
            name: "ER Modelling to Relational Mapping",
            description: "Designing entity relationship diagrams and converting them to database tables.",
            readContent: "Entity-Relationship (ER) models define schemas visually using entities, attributes, and relationships. During relational mapping: Strong entities become tables. Weak entities map with foreign keys pointing to their parent table. Relationships are resolved based on cardinality (1:1, 1:N, or M:N, where M:N creates an auxiliary bridge table)."
          },
          {
            id: "dbms-m1-t2",
            name: "Normalization Forms",
            description: "1NF, 2NF, 3NF, and BCNF to remove redundancies.",
            readContent: "Normalization structures database relations to avoid insertion, update, and deletion anomalies. 1NF mandates scalar atomic values. 2NF removes partial functional dependencies. 3NF removes transitive functional dependencies. BCNF ensures that for every functional dependency X -> Y, X must be a super key."
          }
        ]
      },
      {
        number: 2,
        title: "SQL & Transaction Management",
        topics: [
          {
            id: "dbms-m2-t1",
            name: "Structured Query Language (SQL)",
            description: "Data Definition Language (DDL) and Data Manipulation Language (DML).",
            readContent: "DDL manages structure (CREATE, ALTER, DROP, TRUNCATE). DML manages rows inside structure (SELECT, INSERT, UPDATE, DELETE). SQL queries support aggregation, ordering, grouping, and advanced subqueries."
          },
          {
            id: "dbms-m2-t2",
            name: "Transaction Properties (ACID)",
            description: "Atomicity, Consistency, Isolation, and Durability guarantees.",
            readContent: "ACID properties secure transactions. Atomicity guarantees all-or-nothing completion. Consistency keeps state valid. Isolation blocks simultaneous transactions from clashing (solved via locking or concurrency protocols). Durability guarantees committed results persist even during power crashes."
          }
        ]
      }
    ],
    labs: [
      {
        id: 1,
        title: "Database DDL/DML Practice on Company Schema",
        difficulty: "Medium",
        estimatedTime: "2 Hours",
        objectives: [
          "Create tables with foreign keys and unique constraints",
          "Apply aggregate queries (GROUP BY, HAVING)",
          "Practice nested joins"
        ],
        requirements: ["SQLite / PostgreSQL engine"],
        code: `-- DDL: Create department and employee tables
CREATE TABLE Department (
    dept_id INTEGER PRIMARY KEY,
    dept_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE Employee (
    emp_id INTEGER PRIMARY KEY,
    emp_name VARCHAR(100) NOT NULL,
    salary DECIMAL(10, 2),
    dept_id INTEGER,
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
);

-- DML: Insert and query operations
INSERT INTO Department VALUES (1, 'Engineering');
INSERT INTO Department VALUES (2, 'HR');

INSERT INTO Employee VALUES (101, 'Alka', 85000.00, 1);
INSERT INTO Employee VALUES (102, 'Sabu', 45000.00, 2);

-- Query: Average salary per department
SELECT d.dept_name, AVG(e.salary) as avg_sal
FROM Department d
JOIN Employee e ON d.dept_id = e.dept_id
GROUP BY d.dept_name
HAVING AVG(e.salary) > 50000;`,
        language: "SQL",
        visualExplanation: "DDL defines structural rules (constraints, keys) in memory. DML processes and stores rows within these rules. JOINS use hashing or nested loop lookups to link matching values across separate files instantly.",
        vivaQuestions: [
          {
            question: "What is the difference between WHERE and HAVING in SQL?",
            answer: "WHERE filters individual rows before groups are formed, while HAVING filters aggregated group results after GROUP BY is processed."
          },
          {
            question: "What are foreign key constraints?",
            answer: "Referential integrity constraints that prevent child records from referencing non-existent parent primary keys."
          }
        ],
        marksDistribution: [
          { item: "Database design setup", marks: 10 },
          { item: "Correct Query execution", marks: 20 },
          { item: "Expected Output matches", marks: 10 },
          { item: "Viva voce", marks: 10 }
        ],
        commonErrors: [
          "Failing to respect referential integrity ordering (inserting child rows before parent primary keys are created).",
          "Selecting non-aggregated columns alongside group actions without grouping them first."
        ]
      }
    ],
    pyqs: [
      {
        question: "Explain 1NF, 2NF, and 3NF with illustrative relation examples.",
        year: "May 2024",
        marks: 12,
        frequency: 5,
        moduleNumber: 1,
        solution: "1NF removes repeating groups (making fields atomic). 2NF eliminates partial dependency (where non-prime attributes rely only on parts of a composite primary key). 3NF eliminates transitive dependencies (where X -> Y and Y -> Z is mapped)."
      }
    ]
  }
];

export const semesterList: Semester[] = [
  {
    number: 1,
    title: "Semester 1",
    credits: 18,
    difficulty: "Medium",
    completionRate: 100,
    subjects: []
  },
  {
    number: 2,
    title: "Semester 2",
    credits: 19,
    difficulty: "Medium",
    completionRate: 100,
    subjects: []
  },
  {
    number: 3,
    title: "Semester 3",
    credits: 22,
    difficulty: "Hard",
    completionRate: 60,
    subjects: sem3Subjects
  },
  {
    number: 4,
    title: "Semester 4",
    credits: 22,
    difficulty: "Hard",
    completionRate: 15,
    subjects: sem4Subjects
  },
  {
    number: 5,
    title: "Semester 5",
    credits: 21,
    difficulty: "Hard",
    completionRate: 0,
    subjects: []
  },
  {
    number: 6,
    title: "Semester 6",
    credits: 21,
    difficulty: "Hard",
    completionRate: 0,
    subjects: []
  },
  {
    number: 7,
    title: "Semester 7",
    credits: 20,
    difficulty: "Medium",
    completionRate: 0,
    subjects: []
  },
  {
    number: 8,
    title: "Semester 8",
    credits: 18,
    difficulty: "Medium",
    completionRate: 0,
    subjects: []
  }
];
