export const examples = [
  {
    id: "example-1",
    language: "python",
    code_snippet: `class Car:
    def __init__(self, color="red", make="Toyota", model="Corolla", year=2020):
        self.color = color
        self.make = make
        self.model = model
        self.year = year

    def display_info(self):
        return f"{self.year} {self.make} {self.model} in {self.color} color"

my_car = Car()
# print(my_car.display_info())
`,
    review_comments: [
      "Make the class more detailed. It only has one attribute.",
      "The default values for make, model, and year are too specific. Consider making them optional.",
      "The `display_info` method could be improved to use string formatting more effectively.",
      "This is inefficient. Don't loop twice conceptually.",
      "Variable 'u' is a bad name.",
      "Boolean comparison '== True' is redundant."
    ].join("\n"),
  },
  {
    id: "example-2",
    language: "javascript",
    code_snippet: `function calculateTotal(items) {
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].quantity;
    }
    return total;
}

const shoppingCart = [
    { name: "Laptop", price: 1200, quantity: 1 },
    { name: "Mouse", price: 25, quantity: 2 },
    { name: "Keyboard", price: 75, quantity: 1 }
];

// console.log(calculateTotal(shoppingCart));
`,
    review_comments: [
      "This loop can be simplified with reduce.",
      "The function name isn't descriptive enough for what it calculates.",
      "Consider adding type definitions if this were TypeScript."
    ].join("\n"),
  },
  {
    id: "example-3",
    language: "typescript",
    code_snippet: `interface User {
    name: string;
    email: string;
    isActive: boolean;
    role: 'admin' | 'user' | 'guest';
}

function filterActiveUsers(users: User[]): User[] {
    const activeUsers: User[] = [];
    users.forEach(user => {
        if (user.isActive === true) {
            activeUsers.push(user);
        }
    });
    return activeUsers;
}

const usersList: User[] = [
    { name: "Alice", email: "alice@example.com", isActive: true, role: 'admin' },
    { name: "Bob", email: "bob@example.com", isActive: false, role: 'user' },
    { name: "Charlie", email: "charlie@example.com", isActive: true, role: 'guest' },
];

// console.log(filterActiveUsers(usersList));
`,
    review_comments: [
      "The boolean comparison is redundant.",
      "This can be made more concise using filter.",
      "The return type is explicitly User[], which is good, but the filtering logic could be more functional."
    ].join("\n"),
  },
  {
    id: "example-4",
    language: "go",
    code_snippet: `package main

import (
	"fmt"
)

func main() {
	names := []string{"Alice", "Bob", "Charlie"}
	for i := 0; i < len(names); i++ {
		fmt.Println("Hello, " + names[i])
	}
}
`,
    review_comments: [
      "The string concatenation in the loop is inefficient. Use fmt.Sprintf or a string builder.",
      "Consider using a range-based for loop for simplicity when iterating over slices.",
      "Add comments to explain the purpose of the main function."
    ].join("\n"),
  },
  {
    id: "example-5",
    language: "java",
    code_snippet: `import java.util.ArrayList;
import java.util.List;

public class UserManager {

    public List<String> getActiveUsernames(List<User> users) {
        List<String> activeUsernames = new ArrayList<>();
        for (User user : users) {
            if (user.isActive()) {
                activeUsernames.add(user.getUsername());
            }
        }
        return activeUsernames;
    }
}

class User {
    private String username;
    private boolean active;

    public User(String username, boolean active) {
        this.username = username;
        this.active = active;
    }

    public String getUsername() {
        return username;
    }

    public boolean isActive() {
        return active;
    }
}
`,
    review_comments: [
      "This can be simplified using Java 8 streams and lambda expressions.",
      "The User class should have appropriate equals() and hashCode() methods.",
      "Consider making the User class immutable for better thread safety."
    ].join("\n"),
  },
  {
    id: "example-6",
    language: "python",
    code_snippet: `def calculate_average(numbers):
    total = 0
    for num in numbers:
        total += num
    return total / len(numbers)

my_numbers = [10, 20, 30, 40, 50]
# print(calculate_average(my_numbers))
`,
    review_comments: [
      "This function doesn't handle empty lists, leading to a ZeroDivisionError.",
      "Python has a built-in `sum()` function that could simplify this.",
      "Consider adding a docstring to explain the function's purpose, arguments, and return value."
    ].join("\n"),
  },
  {
    id: "example-7",
    language: "javascript",
    code_snippet: `const settings = {
    theme: 'light',
    notifications: true,
    language: 'en',
    version: '1.0.0'
};

function updateSettings(newSettings) {
    for (const key in newSettings) {
        if (settings.hasOwnProperty(key)) {
            settings[key] = newSettings[key];
        }
    }
}

// updateSettings({ theme: 'dark', language: 'fr' });
// console.log(settings);
`,
    review_comments: [
      "Directly modifying a global object like `settings` can lead to side effects. Consider returning a new object.",
      "The `hasOwnProperty` check is good, but a more functional approach would be to use object spread syntax.",
      "This function doesn't validate the types of `newSettings` properties, which could introduce bugs."
    ].join("\n"),
  },
  {
    id: "example-8",
    language: "python",
    code_snippet: `import os

def read_file_content(filepath):
    if os.path.exists(filepath):
        with open(filepath, 'r') as f:
            content = f.read()
        return content
    else:
        return "File not found"

# file_data = read_file_content("non_existent_file.txt")
# print(file_data)
`,
    review_comments: [
      "Returning a string 'File not found' is not a Pythonic way to handle errors. Raise an exception instead.",
      "The function name could be more specific, like `get_file_text`.",
      "Consider adding error handling for file permissions or other I/O errors."
    ].join("\n"),
  },
  {
    id: "example-9",
    language: "java",
    code_snippet: `public class StringManipulator {

    public String reverseString(String input) {
        StringBuilder reversed = new StringBuilder();
        for (int i = input.length() - 1; i >= 0; i--) {
            reversed.append(input.charAt(i));
        }
        return reversed.toString();
    }

    public boolean isPalindrome(String input) {
        String reversed = reverseString(input);
        return input.equalsIgnoreCase(reversed);
    }

//    public static void main(String[] args) {
//        StringManipulator sm = new StringManipulator();
//        System.out.println(sm.reverseString("hello")); // olleh
//        System.out.println(sm.isPalindrome("madam"));   // true
//    }
}
`,
    review_comments: [
      "The `reverseString` method can be made more concise using `StringBuilder.reverse()`.",
      "The `isPalindrome` method could be optimized to avoid creating a new reversed string for large inputs.",
      "Consider adding Javadoc comments to explain the purpose and parameters of each method."
    ].join("\n"),
  },
];
