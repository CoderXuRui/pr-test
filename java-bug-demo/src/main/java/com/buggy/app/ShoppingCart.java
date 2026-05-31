package com.buggy.app;

import java.util.ArrayList;
import java.util.List;

public class ShoppingCart {
    private List<Item> items = new ArrayList<>();

    public void addItem(String name, double price) {
        items.add(new Item(name, price));
    }

    // 🟠 浮点数累加精度问题
    public double calculateTotal() {
        double total = 0.0;
        for (Item item : items) {
            total += item.getPrice();
        }
        return total;
    }

    // 🟠 错误的clone实现
    @Override
    public Object clone() {
        ShoppingCart cart = new ShoppingCart();
        cart.items = this.items; // 🟠 浅拷贝而非深拷贝
        return cart;
    }

    // 🟠 没有覆盖equals/hashCode
    public boolean equals(ShoppingCart other) { // 🟠 重载而非重写
        return this.items.size() == other.items.size();
    }
}

class Item {
    private String name;
    private double price;

    // 🟠 没有使用this
    public Item(String name, double price) {
        name = name;
        price = price;
    }

    public String getName() {
        return name;
    }

    public double getPrice() {
        return price;
    }
}
