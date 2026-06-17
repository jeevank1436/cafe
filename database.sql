
CREATE DATABASE IF NOT EXISTS jmcafe;
USE jmcafe;

-- ADMIN TABLE
CREATE TABLE admin (
  username VARCHAR(100) NOT NULL,
  password VARCHAR(100) NOT NULL,
  PRIMARY KEY (username)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

INSERT INTO admin (username, password) VALUES ('admin', 'admin123');

-- RESERVATION TABLE
CREATE TABLE reservation (
  seatid     INT(11) NOT NULL AUTO_INCREMENT,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(100) NOT NULL,
  phone      VARCHAR(100) NOT NULL,
  date       VARCHAR(100) NOT NULL,
  seatcount  INT(11) NOT NULL,
  time       VARCHAR(100) NOT NULL,
  message    VARCHAR(200) NOT NULL,
  status     VARCHAR(20) DEFAULT 'pending',
  PRIMARY KEY (seatid)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- MENU TABLE
CREATE TABLE menu (
  id          INT(11) NOT NULL AUTO_INCREMENT,
  name        VARCHAR(100) NOT NULL,
  category    VARCHAR(50) NOT NULL,
  price       DECIMAL(10,2) NOT NULL,
  description VARCHAR(255) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

INSERT INTO menu (name, category, price, description) VALUES
('Espresso',         'Coffee',    120.00, 'Strong Italian coffee'),
('Cappuccino',       'Coffee',    160.00, 'Espresso with steamed milk foam'),
('Cold Brew',        'Coffee',    180.00, 'Slow-steeped cold coffee'),
('Masala Chai',      'Tea',        80.00, 'Spiced Indian tea with milk'),
('Green Tea',        'Tea',       100.00, 'Refreshing Japanese green tea'),
('Croissant',        'Bakery',    140.00, 'Buttery flaky pastry'),
('Chocolate Brownie','Dessert',   120.00, 'Rich fudgy brownie'),
('Club Sandwich',    'Food',      220.00, 'Triple-decker sandwich'),
('Veg Pasta',        'Food',      260.00, 'Creamy penne with veggies'),
('Mango Smoothie',   'Beverages', 150.00, 'Fresh mango blended drink');

-- CHEFS TABLE
CREATE TABLE chefs (
  id         INT(11) NOT NULL AUTO_INCREMENT,
  name       VARCHAR(100) NOT NULL,
  specialty  VARCHAR(100) NOT NULL,
  experience VARCHAR(50) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

INSERT INTO chefs (name, specialty, experience) VALUES
('Ravi Kumar',   'Italian Cuisine', '8 years'),
('Priya Sharma', 'Baked Goods',     '5 years'),
('Arjun Nair',   'South Indian',    '10 years');
