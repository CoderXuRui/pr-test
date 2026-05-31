package com.buggy.app;

public class NumberCruncher {

    // 🟠 没有处理除零
    public double divide(int a, int b) {
        return a / b;
    }

    // 🟠 浮点数精度问题
    public double calculateDiscount(double price, double discount) {
        return price - (price * discount / 100);
    }

    // 🟠 使用 == 比较浮点数
    public boolean isZero(double value) {
        return value == 0.0;
    }

    // 🟠 整数溢出
    public int multiply(int a, int b) {
        return a * b; // 没有检查溢出
    }

    // 🟠 错误的自增
    public int badIncrement(int x) {
        x = x++; // 这个几乎没效果
        return x;
    }

    // 🟠 使用 equals 比较基本类型
    public boolean compareIntegers(Integer a, int b) {
        return a.equals(b); // 如果a是null会NPE
    }

    // 🟢 无意义的变量名
    public int doCalc(int a, int b, int c) {
        int x = a + b;
        int y = x * c;
        int z = y - a;
        return z;
    }
}
