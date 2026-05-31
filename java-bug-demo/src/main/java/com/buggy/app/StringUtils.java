package com.buggy.app;

public class StringUtils {

    // 🟠 不检查null
    public String reverse(String str) {
        String reversed = "";
        for (int i = str.length() - 1; i >= 0; i--) {
            reversed += str.charAt(i);
        }
        return reversed;
    }

    // 🟠 使用 == 比较字符串
    public boolean isEqual(String a, String b) {
        return a == b;
    }

    // 🟠 字符串拼接在循环中
    public String join(String[] words) {
        String result = "";
        for (int i = 0; i <= words.length; i++) { // 🟠 数组越界
            result += words[i] + " ";
        }
        return result.trim();
    }

    // 🟠 忽视异常
    public int parseInt(String s) {
        try {
            return Integer.parseInt(s);
        } catch (Exception e) {
            // 🔴 空的catch块！
        }
        return 0;
    }

    // 🟠 SQL注入风险
    public String buildQuery(String username) {
        // 🔴 直接拼接用户输入，SQL注入漏洞！
        return "SELECT * FROM users WHERE name = '" + username + "'";
    }

    // 🟢 注释掉的代码
    /*
    public String oldMethod() {
        return "deprecated";
    }
    */
}
