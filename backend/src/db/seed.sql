INSERT INTO properties (title, location, price, bedrooms, bathrooms, sqft, type, status, leads, views, image_url) VALUES
('Sunset Villa', 'Jaipur, Vaishali Nagar', 8500000, 4, 3, 2800, 'villa', 'available', 24, 340, '/images/p1.jpg'),
('Modern Apartment', 'Jaipur, Malviya Nagar', 3200000, 2, 2, 1100, 'apartment', 'available', 18, 290, '/images/p2.jpg'),
('Lake View Penthouse', 'Udaipur, Fateh Sagar', 12000000, 3, 3, 2200, 'penthouse', 'available', 42, 580, '/images/p3.jpg'),
('Garden Bungalow', 'Jaipur, C-Scheme', 15000000, 5, 4, 3500, 'bungalow', 'available', 31, 410, '/images/p4.jpg'),
('Cozy Studio', 'Jaipur, Tonk Road', 1800000, 1, 1, 550, 'apartment', 'available', 8, 120, '/images/p5.jpg'),
('Heritage Haveli', 'Jodhpur, Old City', 22000000, 6, 5, 4800, 'haveli', 'sold', 56, 890, '/images/p6.jpg'),
('Sky Tower Flat', 'Jaipur, Ajmer Road', 4500000, 3, 2, 1400, 'apartment', 'available', 15, 210, '/images/p7.jpg'),
('Palm Residency', 'Jaipur, Jagatpura', 5200000, 3, 2, 1600, 'apartment', 'available', 22, 310, '/images/p8.jpg'),
('Royal Estate', 'Jaipur, Bani Park', 18000000, 5, 4, 4000, 'villa', 'available', 38, 520, '/images/p9.jpg'),
('Budget Home', 'Jaipur, Sitapura', 2400000, 2, 1, 850, 'apartment', 'available', 11, 180, '/images/p10.jpg'),
('Desert View Plot', 'Jodhpur, PAL Road', 6000000, 0, 0, 5000, 'plot', 'available', 5, 90, '/images/p11.jpg'),
('Tech Park Condo', 'Jaipur, Mahindra SEZ', 3800000, 2, 2, 1050, 'apartment', 'available', 19, 260, '/images/p12.jpg');

INSERT INTO campaigns (name, property_id, budget, spent, leads, clicks, impressions, status, start_date, end_date) VALUES
('Sunset Villa Launch', 1, 50000, 32000, 24, 480, 12000, 'active', '2024-01-15', '2024-03-15'),
('Malviya Nagar Boost', 2, 25000, 25000, 18, 350, 8500, 'completed', '2024-01-01', '2024-02-28'),
('Lake View Premium', 3, 80000, 45000, 42, 920, 22000, 'active', '2024-02-01', '2024-04-30'),
('C-Scheme Exclusive', 4, 60000, 38000, 31, 610, 15000, 'active', '2024-01-20', '2024-04-20'),
('Budget Homes Push', 10, 15000, 15000, 11, 220, 5500, 'completed', '2024-01-10', '2024-02-10'),
('Heritage Special', 6, 100000, 88000, 56, 1400, 35000, 'completed', '2023-11-01', '2024-01-31'),
('Sky Tower Early Bird', 7, 30000, 18000, 15, 300, 7500, 'active', '2024-02-15', '2024-05-15'),
('Royal Estate VIP', 9, 75000, 52000, 38, 780, 19000, 'active', '2024-02-01', '2024-05-01');

INSERT INTO inquiries (property_id, name, email, phone, message, status, created_at) VALUES
(1, 'Rahul Verma', 'rahul@email.com', '9876543210', 'Interested in site visit', 'new', NOW() - INTERVAL '2 days'),
(3, 'Priya Singh', 'priya@email.com', '9876543211', 'What is the maintenance cost?', 'contacted', NOW() - INTERVAL '5 days'),
(4, 'Amit Sharma', 'amit@email.com', '9876543212', 'Is price negotiable?', 'new', NOW() - INTERVAL '1 day'),
(1, 'Sneha Patel', 'sneha@email.com', '9876543213', 'Can I schedule a weekend visit?', 'new', NOW() - INTERVAL '3 hours'),
(6, 'Vikram Rathore', 'vikram@email.com', '9876543214', 'Heritage property details needed', 'converted', NOW() - INTERVAL '10 days'),
(9, 'Neha Gupta', 'neha@email.com', '9876543215', 'Loan assistance available?', 'contacted', NOW() - INTERVAL '4 days');
