-- 瓜子二手车项目数据库导出
-- 姓名：鲁家祺  学号：24001010920
-- 数据库：SQLite  导出时间：2026-12-07T06:54:12.667Z

-- ----------------------------
-- Table structure for lu_brands
-- ----------------------------
DROP TABLE IF EXISTS lu_brands;
CREATE TABLE lu_brands (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      initial TEXT,
      logo TEXT,
      sort INTEGER DEFAULT 0
    );

-- Records of lu_brands (8 rows)
INSERT INTO lu_brands (id,name,initial,logo,sort) VALUES (1,'奥迪','奥','/images/brand-1.svg',0);
INSERT INTO lu_brands (id,name,initial,logo,sort) VALUES (2,'宝马','宝','/images/brand-2.svg',1);
INSERT INTO lu_brands (id,name,initial,logo,sort) VALUES (3,'奔驰','奔','/images/brand-3.svg',2);
INSERT INTO lu_brands (id,name,initial,logo,sort) VALUES (4,'大众','大','/images/brand-4.svg',3);
INSERT INTO lu_brands (id,name,initial,logo,sort) VALUES (5,'丰田','丰','/images/brand-5.svg',4);
INSERT INTO lu_brands (id,name,initial,logo,sort) VALUES (6,'本田','本','/images/brand-6.svg',5);
INSERT INTO lu_brands (id,name,initial,logo,sort) VALUES (7,'比亚迪','比','/images/brand-7.svg',6);
INSERT INTO lu_brands (id,name,initial,logo,sort) VALUES (8,'特斯拉','特','/images/brand-8.svg',7);

-- ----------------------------
-- Table structure for lu_cars
-- ----------------------------
DROP TABLE IF EXISTS lu_cars;
CREATE TABLE lu_cars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      brand_id INTEGER,
      price REAL NOT NULL,
      mileage REAL,
      year INTEGER,
      city TEXT,
      cover TEXT,
      description TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

-- Records of lu_cars (24 rows)
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (1,'奥迪 A4L 2021款 40 TFSI',1,18.8,3.2,2021,'北京','/images/car-1.svg','奥迪 A4L 2021款 40 TFSI，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:29');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (2,'宝马 3系 2020款 325Li',2,22.5,4.1,2020,'上海','/images/car-2.svg','宝马 3系 2020款 325Li，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (3,'奔驰 C级 2022款 C260L',3,25.6,2.3,2022,'广州','/images/car-3.svg','奔驰 C级 2022款 C260L，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (4,'大众 帕萨特 2021款 330TSI',4,13.9,5.6,2021,'深圳','/images/car-4.svg','大众 帕萨特 2021款 330TSI，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (5,'丰田 凯美瑞 2020款 2.5G',5,14.2,6,2020,'杭州','/images/car-5.svg','丰田 凯美瑞 2020款 2.5G，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (6,'本田 雅阁 2022款 260TURBO',6,16.8,2.8,2022,'南京','/images/car-6.svg','本田 雅阁 2022款 260TURBO，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (7,'比亚迪 汉EV 2023款 605KM',7,19.9,1.5,2023,'成都','/images/car-7.svg','比亚迪 汉EV 2023款 605KM，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (8,'特斯拉 Model 3 2021款 标准续航',8,20.5,3.8,2021,'北京','/images/car-8.svg','特斯拉 Model 3 2021款 标准续航，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (9,'奥迪 Q5L 2020款 45 TFSI',1,28.8,5.2,2020,'天津','/images/car-1.svg','奥迪 Q5L 2020款 45 TFSI，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (10,'宝马 X3 2021款 xDrive25i',2,30.2,4,2021,'武汉','/images/car-2.svg','宝马 X3 2021款 xDrive25i，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (11,'奔驰 GLC 2020款 260L',3,32.6,5.5,2020,'西安','/images/car-3.svg','奔驰 GLC 2020款 260L，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (12,'大众 迈腾 2022款 380TSI',4,15.8,3.1,2022,'苏州','/images/car-4.svg','大众 迈腾 2022款 380TSI，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (13,'丰田 卡罗拉 2021款 1.2T',5,9.6,4.7,2021,'重庆','/images/car-5.svg','丰田 卡罗拉 2021款 1.2T，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (14,'本田 CR-V 2020款 240TURBO',6,17.2,5.9,2020,'长沙','/images/car-6.svg','本田 CR-V 2020款 240TURBO，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (15,'比亚迪 秦PLUS 2023款 DM-i',7,10.8,1.2,2023,'广州','/images/car-7.svg','比亚迪 秦PLUS 2023款 DM-i，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (16,'特斯拉 Model Y 2022款 长续航',8,28.9,2.6,2022,'上海','/images/car-8.svg','特斯拉 Model Y 2022款 长续航，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (17,'奥迪 A6L 2019款 45 TFSI',1,31.5,7.1,2019,'北京','/images/car-1.svg','奥迪 A6L 2019款 45 TFSI，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (18,'宝马 5系 2021款 525Li',2,34.8,4.4,2021,'深圳','/images/car-2.svg','宝马 5系 2021款 525Li，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (19,'奔驰 E级 2020款 E260L',3,36.2,5.8,2020,'杭州','/images/car-3.svg','奔驰 E级 2020款 E260L，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (20,'大众 途观L 2022款 330TSI',4,18.6,3,2022,'青岛','/images/car-4.svg','大众 途观L 2022款 330TSI，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (21,'丰田 RAV4 2021款 2.0L',5,17.9,4.2,2021,'厦门','/images/car-5.svg','丰田 RAV4 2021款 2.0L，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (22,'本田 思域 2022款 240TURBO',6,12.8,2.1,2022,'南京','/images/car-6.svg','本田 思域 2022款 240TURBO，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (23,'比亚迪 宋PLUS 2023款 EV',7,16.5,1.8,2023,'成都','/images/car-7.svg','比亚迪 宋PLUS 2023款 EV，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');
INSERT INTO lu_cars (id,title,brand_id,price,mileage,year,city,cover,description,created_at) VALUES (24,'特斯拉 Model S 2020款 长续航',8,42,5,2020,'北京','/images/car-8.svg','特斯拉 Model S 2020款 长续航，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。','2026-11-30 06:14:30');

-- ----------------------------
-- Table structure for lu_users
-- ----------------------------
DROP TABLE IF EXISTS lu_users;
CREATE TABLE lu_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      avatar TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

-- Records of lu_users (3 rows)
INSERT INTO lu_users (id,username,password_hash,phone,email,avatar,created_at) VALUES (1,'lujiaqi','9041c84a7d31936eac46edf0c9ecd2eb1f04d74401a508ddc39005ade3bb56c9','13800000000','lujiaqi@example.com',NULL,'2026-11-30 06:14:30');
INSERT INTO lu_users (id,username,password_hash,phone,email,avatar,created_at) VALUES (2,'testuser','9041c84a7d31936eac46edf0c9ecd2eb1f04d74401a508ddc39005ade3bb56c9','13900000000','test@example.com',NULL,'2026-11-30 06:14:30');
INSERT INTO lu_users (id,username,password_hash,phone,email,avatar,created_at) VALUES (3,'24001010920','d992da763bcdf588d66f0d01cff8287df8c675625eefda1968e6e8352ca39a35','13513607602','435714412',NULL,'2026-12-03 05:40:34');

-- ----------------------------
-- Table structure for lu_favorites
-- ----------------------------
DROP TABLE IF EXISTS lu_favorites;
CREATE TABLE lu_favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      car_id INTEGER NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

-- Records of lu_favorites (3 rows)
INSERT INTO lu_favorites (id,user_id,car_id,created_at) VALUES (1,1,1,'2026-11-30 06:14:30');
INSERT INTO lu_favorites (id,user_id,car_id,created_at) VALUES (2,1,7,'2026-11-30 06:14:31');
INSERT INTO lu_favorites (id,user_id,car_id,created_at) VALUES (3,2,3,'2026-11-30 06:14:31');
