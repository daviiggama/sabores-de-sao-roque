-- =====================================================
-- Sabores de São Roque: banco de dados
-- Tabelas: restaurantes, categorias, restaurante_categoria
-- Importe no phpMyAdmin ou rode: mysql -u root < sql/banco.sql
-- =====================================================

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS sabores_sao_roque
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sabores_sao_roque;

DROP TABLE IF EXISTS restaurante_categoria;
DROP TABLE IF EXISTS restaurantes;
DROP TABLE IF EXISTS categorias;

CREATE TABLE restaurantes (
  id        INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nome      VARCHAR(120) NOT NULL,
  descricao VARCHAR(300) NOT NULL,
  endereco  VARCHAR(200) NOT NULL,
  telefone  VARCHAR(20)  NULL,
  horario   VARCHAR(120) NULL,
  preco     TINYINT UNSIGNED NULL,
  emoji     VARCHAR(8)   NOT NULL DEFAULT '🍽️'
) ENGINE=InnoDB;

CREATE TABLE categorias (
  id   INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(60) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE restaurante_categoria (
  restaurante_id INT UNSIGNED NOT NULL,
  categoria_id   INT UNSIGNED NOT NULL,
  PRIMARY KEY (restaurante_id, categoria_id),
  FOREIGN KEY (restaurante_id) REFERENCES restaurantes(id) ON DELETE CASCADE,
  FOREIGN KEY (categoria_id)   REFERENCES categorias(id)   ON DELETE CASCADE
) ENGINE=InnoDB;

INSERT INTO categorias (id, nome) VALUES
  (1, 'comida brasileira'),
  (2, 'comida mineira'),
  (3, 'comida italiana'),
  (4, 'comida portuguesa'),
  (5, 'comida japonesa'),
  (6, 'pizzaria'),
  (7, 'hamburgueria'),
  (8, 'churrasco'),
  (9, 'frutos do mar'),
  (10, 'doces'),
  (11, 'sorvete'),
  (12, 'cafeteria'),
  (13, 'vinícola'),
  (14, 'bar e petiscos');

INSERT INTO restaurantes (id, nome, descricao, endereco, telefone, horario, preco, emoji) VALUES
  (1, 'Vila Don Patto', 'Complexo na Estrada do Vinho com vinícola, restaurante de culinária italiana e portuguesa e sorveteria.', 'Estrada do Vinho, km 2,5 – São Roque', '(11) 4711-3001', NULL, NULL, '🍷'),
  (2, 'Quinta do Olivardo', 'Restaurante de culinária portuguesa na Estrada do Vinho, com adega, vinhos próprios e pastel de belém feito na hora.', 'Estrada do Vinho, km 4 – Sorocamirim, São Roque', '(11) 98856-3222', NULL, NULL, '🍷'),
  (3, 'A Quinta do Marquês', 'Culinária portuguesa, padaria e café da manhã à beira da Castello Branco.', 'Rod. Pres. Castello Branco, km 57 – Mombaça, São Roque', '(11) 4717-9800', NULL, NULL, '🥐'),
  (4, 'Port''Alba', 'Pizzaria e restaurante italiano no Jardim Villaça.', 'R. São Francisco, 315 – Jardim Villaça, São Roque', '(11) 4712-8257', NULL, NULL, '🍕'),
  (5, 'Applebee''s (Catarina Fashion Outlet)', 'Restaurante americano com hambúrgueres e bar, dentro do Catarina Fashion Outlet.', 'R. Rafael Dias Costa, 140 – Catarina Fashion Outlet, São Roque', '(11) 95185-2629', NULL, NULL, '🍔'),
  (6, 'Restaurante Camponesa', 'Comida brasileira e italiana no Catarina Fashion Outlet.', 'Rod. Pres. Castello Branco, km 60 – Catarina Fashion Outlet, São Roque', '(11) 4130-4712', NULL, NULL, '🍛'),
  (7, 'Stefano Hotel e Restaurante', 'Hotel com restaurante de culinária italiana no Taboão.', 'Av. Antonio Pannellini, 2635 – Taboão, São Roque', '(11) 4714-1464', NULL, NULL, '🍝'),
  (8, 'Carioca Pizza', 'Pizzaria tradicional no centro, perto da rodoviária.', 'R. Cezário Mota, 5 – Centro, São Roque', '(11) 4713-2221', NULL, NULL, '🍕'),
  (9, 'Perez Restaurante', 'Comida brasileira e mineira na Estrada do Vinho.', 'Estrada do Vinho, 1100 – Gabriel Piza, São Roque', '(11) 94774-4513', NULL, NULL, '🍛'),
  (10, 'Benê Frutos do Mar & Comida Japonesa', 'Frutos do mar e comida japonesa no centro.', 'Av. Tiradentes, 569 – Centro, São Roque', '(11) 2428-4465', NULL, NULL, '🍤'),
  (11, 'La Maison de la Bière', 'Cervejaria e bar com cozinha na Av. Antonino Dias Bastos.', 'Av. Antonino Dias Bastos, 1065 – Centro, São Roque', '(11) 4712-3733', NULL, NULL, '🍺'),
  (12, 'The Steak Factory (Catarina Fashion Outlet)', 'Hambúrgueres, carnes e lanches no Catarina Fashion Outlet.', 'Rod. Pres. Castello Branco, km 60 – Catarina Fashion Outlet, São Roque', '(11) 4130-4783', NULL, NULL, '🍔'),
  (13, 'Restaurante Yamami', 'Restaurante japonês no centro.', 'R. Prof. Germano Negrini, 150 – Centro, São Roque', '(11) 4712-3839', NULL, NULL, '🍱'),
  (14, 'Born in Smoke', 'Churrasco defumado, pizzas e cervejas artesanais na Canguera.', 'R. Joaquim Moraes Godinho, 114 – Canguera, São Roque', '(11) 97062-1424', NULL, NULL, '🔥'),
  (15, 'Obará Burguer Grill', 'Hamburgueria e steakhouse no início da Estrada do Vinho, com burgers finalizados na parrilla.', 'R. São Bento, 21 – Jardim Villaça, São Roque', '(11) 99409-8528', NULL, NULL, '🍔'),
  (16, 'Kubo Temakeria', 'Restaurante japonês com sushis e temakis.', 'Av. Antonino Dias Bastos, 749, loja 1 – Vila Irene, São Roque', '(11) 4784-5544', NULL, NULL, '🍣'),
  (17, 'Taki Sushi São Roque', 'Restaurante japonês na Estrada do Vinho.', 'Estrada do Vinho, 3850 – São Roque', '(11) 94047-3706', NULL, NULL, '🍣'),
  (18, 'Pobre Juan', 'Churrascaria no complexo do Catarina Fashion Outlet.', 'Rod. Pres. Castello Branco, km 60 – São Roque', '(11) 4130-4666', NULL, NULL, '🥩'),
  (19, 'Cantina Piovanelli', 'Cantina italiana no centro.', 'Av. Antonino Dias Bastos, 21, loja 5 – Centro, São Roque', '(11) 4784-4680', NULL, NULL, '🍝'),
  (20, 'Cantina Tia Lina', 'Cantina italiana fundada em 1999 na Estrada do Vinho, com área de lazer para a família.', 'Estrada do Vinho, 10400, km 10,4 – Canguera, São Roque', '(11) 4711-2018', NULL, NULL, '🍝'),
  (21, 'Ponto X', 'Comida caseira no centro.', 'Av. Antonino Dias Bastos, 308 – Centro, São Roque', '(11) 99500-7241', NULL, NULL, '🍛'),
  (22, 'WP Lanches', 'Lanchonete no centro.', 'Av. John Kennedy, 315, loja 8 – Centro, São Roque', '(11) 4784-3929', NULL, NULL, '🥪'),
  (23, 'JS Lanches e Pastéis', 'Lanches, pastéis e hambúrgueres no Jardim Bandeirantes.', 'Av. Anhanguera, 299 – Jardim Bandeirantes, São Roque', '(11) 97520-3808', NULL, NULL, '🥪'),
  (24, 'Don Crêpe', 'Creperia com chope e música ao vivo.', 'Av. Bandeirantes, 361 – Jardim Bandeirantes, São Roque', '(11) 96379-0360', NULL, NULL, '🥞'),
  (25, 'Thänks Brewing Co.', 'Cervejaria e brewpub.', 'R. Bento Antônio Pereira, 236 – Jardim Bela Vista, São Roque', '(11) 5199-9250', NULL, NULL, '🍺'),
  (26, 'Lithos Brewpub', 'Brewpub e bar de drinques perto da estação.', 'R. Newton Prado, 67 – Estação, São Roque', '(11) 95159-7063', NULL, NULL, '🍺'),
  (27, 'Roquer Garden Tap House', 'Cervejaria e gastropub.', 'R. Irineu Silveira, 2 – Vila Junqueira, São Roque', '(11) 2550-9253', NULL, NULL, '🍺'),
  (28, 'Vinícola Góes', 'Vinícola tradicional fundada por imigrantes portugueses, com casarão e restaurantes no complexo.', 'Estrada do Vinho, 9111 – Canguera, São Roque', '(11) 4711-3500', NULL, NULL, '🍷'),
  (29, 'Vinhos Canguera', 'Vinícola na Estrada do Vinho.', 'Estrada do Vinho, km 8 – Canguera, São Roque', '(11) 4711-1304', NULL, NULL, '🍷'),
  (30, 'Caracol Chocolates', 'Loja de chocolates com cafeteria na Estrada do Vinho.', 'Estr. Velha de Gabriel Pizá, 400 – Estrada do Vinho, São Roque', NULL, NULL, NULL, '☕'),
  (31, 'Lumos Cafeteria & Armazém', 'Cafeteria e armazém no centro.', 'Ladeira Alfredo Salveti, 59 – Centro, São Roque', '(11) 93314-9495', NULL, NULL, '☕'),
  (32, 'Os Decididos Burger House', 'Hamburgueria artesanal no centro, com lanches e porções.', 'R. Rui Barbosa, 596 – Centro, São Roque', '(11) 95693-5603', NULL, NULL, '🍔');

INSERT INTO restaurante_categoria (restaurante_id, categoria_id) VALUES
  (1, 3),
  (1, 4),
  (1, 11),
  (1, 13),
  (2, 4),
  (2, 13),
  (2, 10),
  (3, 4),
  (3, 12),
  (4, 6),
  (4, 3),
  (5, 7),
  (5, 14),
  (6, 1),
  (6, 3),
  (7, 3),
  (8, 6),
  (9, 1),
  (9, 2),
  (10, 9),
  (10, 5),
  (11, 14),
  (12, 7),
  (13, 5),
  (14, 8),
  (14, 6),
  (14, 14),
  (15, 7),
  (15, 8),
  (16, 5),
  (17, 5),
  (18, 8),
  (19, 3),
  (20, 3),
  (21, 1),
  (22, 7),
  (23, 7),
  (24, 14),
  (25, 14),
  (26, 14),
  (27, 14),
  (28, 13),
  (29, 13),
  (30, 12),
  (30, 10),
  (31, 12),
  (32, 7);
