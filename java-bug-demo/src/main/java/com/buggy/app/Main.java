package com.buggy.app;

import java.util.*;

// 🐛 Buggy Application - PR Review Demo
public class Main {

    // 🔴 硬编码的敏感信息
    private static final String DB_PASSWORD = "admin123";
    private static final String API_KEY = "sk_live_abc123xyz";

    public static void main(String[] args) {
        System.out.println("=== Buggy Application Started ===");
        System.out.println("DB Password: " + DB_PASSWORD); // 🔴 打印敏感信息

        UserManager manager = new UserManager();
        manager.addUser("Alice", "alice@example.com");
        manager.addUser("Bob", "bob@example.com");

        // 🟠 空指针风险
        System.out.println("First user: " + manager.getUser(0).getName());

        // 🟠 数组越界
        System.out.println("User at index 10: " + manager.getUser(10));

        NumberCruncher cruncher = new NumberCruncher();
        System.out.println("Division: " + cruncher.divide(100, 0)); // 🟠 除零

        StringUtils utils = new StringUtils();
        System.out.println("Reversed: " + utils.reverse(null)); // 🟠 null传递

        ShoppingCart cart = new ShoppingCart();
        cart.addItem("Apple", 1.99);
        cart.addItem("Banana", 0.99);
        System.out.println("Total: " + cart.calculateTotal());

        RaceConditionDemo demo = new RaceConditionDemo();
        demo.demo();
    }
}

// 🟢 无意义的类名
class XYZ {
    public void doStuff() {
        System.out.println("Doing stuff...");
    }
}
