CREATE DATABASE IF NOT EXISTS milan_chemicals
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE milan_chemicals;

CREATE TABLE IF NOT EXISTS rfq_products (
  product_id VARCHAR(64) NOT NULL PRIMARY KEY,
  product_name VARCHAR(255) NOT NULL,
  abbreviation VARCHAR(64) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO rfq_products (product_id, product_name, abbreviation) VALUES
  ('mba', 'Methyl Bromo Acetate', 'MBA'),
  ('tcn', '2-Nitro-4-Thiocyano Aniline', 'TCN'),
  ('rcmh', 'R-(-)-3-Carbamoymethyl-5-methylhexanoic Acid', 'RCMH'),
  ('m-bnb', 'Meta Bromo Nitrobenzene', 'm-BNB'),
  ('eba', 'Ethyl Bromo Acetate', 'EBA'),
  ('atd', 'Veratraldehyde', 'ATD'),
  ('tpo', '1,2,4-Triazolo[4,3-a]pyridine-3(2H)-one', 'TPO'),
  ('nab', 'Nitro Amino Benzophenone', 'NAB'),
  ('bnpd', '2-Bromo-2-Nitro-1,3-Propanediol', 'BNPD')
ON DUPLICATE KEY UPDATE
  product_name = VALUES(product_name),
  abbreviation = VALUES(abbreviation);

CREATE TABLE IF NOT EXISTS rfq_requests (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(254) NOT NULL,
  product_id VARCHAR(64) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  quantity_kg DECIMAL(12, 3) NOT NULL,
  email_status ENUM('pending', 'sent', 'failed') NOT NULL DEFAULT 'pending',
  ip_hash CHAR(64) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_rfq_ip_created (ip_hash, created_at),
  INDEX idx_rfq_created (created_at),
  CONSTRAINT fk_rfq_product
    FOREIGN KEY (product_id) REFERENCES rfq_products(product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
