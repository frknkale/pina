-- USERS (restaurants are subclass of users)
INSERT INTO users (id, username, password, email, phone_number, active)
VALUES
(1, 'mcdonalds', '123456', 'mcdonalds@example.com', '123-456-7890', true),
(2, 'dominos', '123456', 'dominos@example.com', '123-456-7891', true),
(3, 'burgerking', '123456', 'burgerking@example.com', '123-456-7892', true),
(4, 'sushihouse', '123456', 'sushihouse@example.com', '123-456-7893', true),
(5, 'pizzahut', '123456', 'pizzahut@example.com', '123-456-7894', true);

-- RESTAURANTS
INSERT INTO restaurants (id, name, description, address, cuisine_type, rating, business_hours, approved, delivery_range)
VALUES
(1, 'McDonald\'s', 'Fast food restaurant', '123 Main St', 'HAMBURGER', 4.5, '08:00 - 23:00', true, 5),
(2, 'Domino\'s', 'Pizza delivery expert', '456 Elm St', 'PIZZA', 4.2, '10:00 - 00:00', true, 7),
(3, 'Burger King', 'Home of the Whopper', '789 Oak St', 'HAMBURGER', 4.1, '09:00 - 23:00', true, 6),
(4, 'Sushi House', 'Fresh sushi and rolls', '321 Maple Ave', 'PIZZA', 4.8, '11:00 - 22:00', true, 3),
(5, 'Pizza Hut', 'Pizza and pasta', '654 Pine St', 'PIZZA', 4.3, '10:30 - 23:30', true, 8);

-- MENU ITEMS
INSERT INTO menu_items (id, name, description, price, available, category, image_url, restaurant_id)
VALUES
(1, 'Big Mac', 'Delicious Big Mac burger', 39.99, true, 'HAMBURGER', 'https://example.com/bigmac.jpg', 1),
(2, 'McChicken', 'Crispy chicken sandwich', 29.99, true, 'HAMBURGER', 'https://example.com/mcchicken.jpg', 1),
(3, 'Pepperoni Pizza', 'Classic pepperoni pizza', 59.99, true, 'PIZZA', 'https://example.com/pepperoni.jpg', 2),
(4, 'Veggie Pizza', 'Vegetarian pizza with veggies', 54.99, true, 'PIZZA', 'https://example.com/veggie.jpg', 2),
(5, 'Whopper', 'Flame-grilled burger', 42.99, true, 'HAMBURGER', 'https://example.com/whopper.jpg', 3),
(6, 'Sushi Combo', 'Mixed sushi rolls', 69.99, true, 'PIZZA', 'https://example.com/sushi.jpg', 4),
(7, 'Cheese Pizza', 'Cheese loaded pizza', 49.99, true, 'PIZZA', 'https://example.com/cheese.jpg', 5);
