-- Seleciona o banco de dados
USE santaBusca;
 
-- Cria a tabela teste
CREATE TABLE IF NOT EXISTS teste (
    id   INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    idade INT NOT NULL
);
 
-- Insere 10 registros aleatórios
INSERT INTO teste (nome, idade) VALUES
('Ana Souza',       22),
('Carlos Lima',     35),
('Fernanda Oliveira', 19),
('João Pereira',    28),
('Mariana Costa',   31),
('Pedro Alves',     17),
('Tatiane Rocha',   24),
('Roberto Mendes',  42),
('Juliana Ferreira', 26),
('Lucas Barbosa',   20);
 
