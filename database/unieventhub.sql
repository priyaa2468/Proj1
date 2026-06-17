CREATE DATABASE unieventhub;

USE unieventhub;

CREATE TABLE events (

    id INT AUTO_INCREMENT PRIMARY KEY,

    title VARCHAR(255) NOT NULL,

    description TEXT NOT NULL,

    college VARCHAR(255) NOT NULL,

    location VARCHAR(255) NOT NULL,

    category VARCHAR(100) NOT NULL,

    event_date VARCHAR(50) NOT NULL

);