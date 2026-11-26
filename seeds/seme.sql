INSERT INTO spettacoli (id, titolo, relatore, pubblico, posti) VALUES
  (1, 'Viaggio sulla Luna',   'Elisa Marchi',  'famiglie', 20),
  (2, 'Buchi neri',           'Tommaso Greco', 'esperti',  15),
  (3, 'Il cielo dei bambini', 'Laura Fontana', 'bambini',   3),
  (4, 'Le stelle di Orione',  'Marco Serra',   'famiglie', 25),
  (5, 'Aurore boreali',       'Giada Rinaldi', 'esperti',  10);
INSERT INTO utenti (id, nome, email, ruolo) VALUES
  (1, 'Sofia Ricci',   'sofia.ricci@example.com',     'visitatore'),
  (2, 'Luca Esposito', 'luca.esposito@example.com',   'visitatore'),
  (3, 'Marta Gallo',   'marta.gallo@example.com',     'visitatore'),
  (4, 'Andrea Costa',  'andrea.costa@example.com',    'visitatore'),
  (5, 'Biglietteria',  'biglietteria@orione.example', 'operatore');
INSERT INTO prenotazioni (id, utente_id, spettacolo_id) VALUES
  (1, 1, 1), (2, 2, 1),
  (3, 2, 3), (4, 3, 3), (5, 4, 3),
  (6, 3, 2),
  (7, 1, 5);