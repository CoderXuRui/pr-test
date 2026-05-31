package com.buggy.app;

public class RaceConditionDemo {
    private int counter = 0;

    // 🟠 竞态条件问题
    public void increment() {
        counter++; // 不是原子操作
    }

    public int getCounter() {
        return counter;
    }

    public void demo() {
        Thread t1 = new Thread(() -> {
            for (int i = 0; i < 10000; i++) {
                increment();
            }
        });

        Thread t2 = new Thread(() -> {
            for (int i = 0; i < 10000; i++) {
                increment();
            }
        });

        t1.start();
        t2.start();

        // 🟠 没有正确等待线程结束
        try {
            Thread.sleep(100); // 休眠而不是join
        } catch (InterruptedException e) {
            // 🔴 吞掉中断异常
        }

        System.out.println("Counter: " + counter); // 结果应该是20000，但会更少
    }
}

// 🟠 内存泄漏演示
class ResourceLeak {
    private static final List<String> LIST = new java.util.ArrayList<>();

    public void add(String item) {
        LIST.add(item); // 🟠 静态集合不断增长
    }

    // 🟠 没有close方法
    public void readFile(String path) {
        try {
            java.io.FileInputStream fis = new java.io.FileInputStream(path);
            // 读取但不关闭流！
            byte[] data = new byte[100];
            fis.read(data);
            // 🔴 没有fis.close()，资源泄漏
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
