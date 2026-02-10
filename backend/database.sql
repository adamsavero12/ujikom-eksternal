CREATE TABLE IF NOT EXISTS manual_guestbook (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    sender_email VARCHAR(255) NOT NULL,
    target_email VARCHAR(255) NOT NULL,
    institution VARCHAR(255),
    phone VARCHAR(20),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
