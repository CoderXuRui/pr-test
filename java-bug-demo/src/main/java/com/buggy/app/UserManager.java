package com.buggy.app;

import java.util.ArrayList;
import java.util.List;

public class UserManager {
    private List<User> users = new ArrayList<>();

    public void addUser(String name, String email) {
        // 🟠 直接存储，无验证
        users.add(new User(name, email));
    }

    public User getUser(int index) {
        // 🟠 不检查索引边界
        return users.get(index);
    }

    public void deleteUser(int index) {
        // 🟠 边遍历边删除（如果有人这么用）
        for (int i = 0; i < users.size(); i++) {
            if (i == index) {
                users.remove(i); // 🟠 这里会导致后续元素错位
            }
        }
    }

    // 🟢 过长的方法
    public void processUsers() {
        for (User u : users) {
            System.out.println("Processing: " + u.getName());
            System.out.println("Email: " + u.getEmail());
            System.out.println("-------------------");
            // 更多重复代码...
            System.out.println("Step 1");
            System.out.println("Step 2");
            System.out.println("Step 3");
            System.out.println("Step 4");
            System.out.println("Step 5");
        }
    }
}

class User {
    private String name;
    private String email;

    public User(String name, String email) {
        // 🟠 赋值错误（this.name = this.name）
        this.name = this.name;
        this.email = this.email;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }
}
