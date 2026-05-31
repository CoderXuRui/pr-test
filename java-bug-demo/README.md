# Java Buggy Demo

这个项目包含大量Java经典bug，用于测试PR审查助手。

## 项目结构
```
src/main/java/com/buggy/app/
├── Main.java           # 主类
├── UserManager.java    # 用户管理
├── NumberCruncher.java # 数值计算
├── StringUtils.java    # 字符串工具
├── ShoppingCart.java   # 购物车
└── RaceConditionDemo.java # 并发问题
```

## 包含的Bug

### 🔴 安全问题
- 硬编码密码和API密钥
- 打印敏感信息
- SQL注入漏洞
- 空的catch块

### 🟠 逻辑/运行时bug
- 空指针引用
- 数组越界
- 除零错误
- 整数溢出
- 浮点数精度问题
- 用==比较字符串
- 用==比较浮点数
- 构造器赋值错误
- 竞态条件
- 资源泄漏（未关闭流）
- 浅拷贝而非深拷贝
- 吞掉InterruptedException
- 错误的自增(x = x++)

### 🟡 性能问题
- 循环中字符串拼接
- 静态集合内存泄漏

### 🟢 代码质量
- 无意义的类名/变量名
- 过长的方法
- 注释掉的代码
- 重载而非重写equals
- 缺少null检查
