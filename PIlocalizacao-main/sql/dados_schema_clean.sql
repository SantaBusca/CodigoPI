-- Importação limpa para dados.json
DROP DATABASE IF EXISTS santaBusca;
CREATE DATABASE santaBusca
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;
USE santaBusca;

DROP TABLE IF EXISTS preco;
DROP TABLE IF EXISTS item;
DROP TABLE IF EXISTS produto;
DROP TABLE IF EXISTS estabelecimento;
DROP TABLE IF EXISTS categoria;

CREATE TABLE categoria (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE estabelecimento (
    id INT AUTO_INCREMENT PRIMARY KEY,
    categoria_id INT NOT NULL,
    nome VARCHAR(150) NOT NULL UNIQUE,
    lat DECIMAL(9,6) NOT NULL,
    lon DECIMAL(9,6) NOT NULL,
    FOREIGN KEY (categoria_id) REFERENCES categoria(id)
) ENGINE=InnoDB;

CREATE TABLE produto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    emoji VARCHAR(32),
    categoria_id INT NOT NULL,
    UNIQUE KEY unique_produto_categoria (nome, categoria_id),
    FOREIGN KEY (categoria_id) REFERENCES categoria(id)
) ENGINE=InnoDB;

CREATE TABLE item (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produto_id INT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    UNIQUE KEY unique_item_produto_marca (produto_id, marca),
    FOREIGN KEY (produto_id) REFERENCES produto(id)
) ENGINE=InnoDB;

CREATE TABLE preco (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT NOT NULL,
    estabelecimento_id INT NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    UNIQUE KEY unique_preco_item_estabelecimento (item_id, estabelecimento_id),
    FOREIGN KEY (item_id) REFERENCES item(id),
    FOREIGN KEY (estabelecimento_id) REFERENCES estabelecimento(id)
) ENGINE=InnoDB;

INSERT INTO categoria (nome) VALUES
    ('Supermercados'),
    ('Farmácias'),
    ('Postos');

INSERT INTO estabelecimento (categoria_id, nome, lat, lon) VALUES
    (1, 'Varejão Supermercado', -6.229100, -36.012300),
    (1, 'Supermercado Rodrigues', -6.224500, -36.015000),
    (1, 'Mercadinho Santa Rita', -6.231000, -36.009000),
    (2, 'Farmácia Chacon', -6.227200, -36.011500),
    (2, 'Farmácia Santa Cruz', -6.226000, -36.013000),
    (2, 'Farmácia Tradição Rocha', -6.228500, -36.010200),
    (3, 'Posto Santa Rita', -6.235000, -36.004000),
    (3, 'Posto Apollo 11', -6.219000, -36.021000),
    (3, 'Rede StopCar', -6.241000, -36.001000);

INSERT INTO produto (nome, emoji, categoria_id) VALUES
    ('Arroz', '🍚', 1),
    ('Feijão', '🫘', 1),
    ('Macarrão', '🍝', 1),
    ('Café', '☕', 1),
    ('Leite', '🥛', 1),
    ('Dipirona', '💊', 2),
    ('Paracetamol', '💉', 2),
    ('Ibuprofeno', '🩺', 2),
    ('Gasolina', '⛽', 3),
    ('Etanol', '🛢️', 3);

INSERT INTO item (produto_id, marca) VALUES
    (1, 'Tio João'),
    (1, 'Caçarola'),
    (2, 'Kicaldo'),
    (3, 'Vitarella'),
    (4, 'Santa Clara'),
    (5, 'Betânia'),
    (6, 'Neo Química'),
    (7, 'Tylenol'),
    (8, 'Alivium'),
    (9, 'Comum'),
    (10, 'Etanol Comum');

INSERT INTO preco (item_id, estabelecimento_id, preco) VALUES
    (1, 1, 22.90),
    (1, 2, 21.50),
    (1, 3, 24.90),
    (2, 3, 20.90),
    (2, 2, 19.99),
    (2, 1, 21.90),
    (3, 1, 8.90),
    (3, 2, 7.99),
    (3, 3, 9.50),
    (4, 1, 5.99),
    (4, 2, 5.50),
    (4, 3, 6.20),
    (5, 1, 14.90),
    (5, 2, 15.20),
    (5, 3, 14.50),
    (6, 1, 6.99),
    (6, 2, 7.20),
    (6, 3, 6.80),
    (7, 4, 7.50),
    (7, 5, 6.70),
    (7, 6, 6.99),
    (8, 4, 13.50),
    (8, 5, 11.99),
    (8, 6, 12.90),
    (9, 4, 19.50),
    (9, 5, 17.99),
    (9, 6, 18.90),
    (10, 7, 6.29),
    (10, 8, 6.19),
    (10, 9, 6.35),
    (11, 7, 4.79),
    (11, 8, 4.69),
    (11, 9, 4.85);
