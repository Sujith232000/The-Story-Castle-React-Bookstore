DELETE FROM book;
ALTER TABLE book AUTO_INCREMENT = 1001;

DELETE FROM category;
ALTER TABLE category AUTO_INCREMENT = 1001;

INSERT INTO `category` (`name`) VALUES ('New Releases'),('Best Seller'),('Fiction'),('Non Fiction'),('Young Adult');

INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Berserk', 'Kentaro Miura', 'Dark, violent fantasy exploring vengeance, destiny, and demons.', 14, 0, FALSE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Expiration Dates', 'Rebecca Serle', 'Time-traveling romance where fate and choices intertwine deeply.', 17, 0, FALSE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Lights Out', 'Navessa Allen', 'Post-apocalyptic survival novel of resilience and rediscovery.', 16, 0, FALSE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Metro 2035', 'Dmit Glukhovsky', 'Dystopian survival underground amidst political intrigue and danger.', 12, 0, TRUE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Nexus', 'Yuval Noah Harari', 'Thought-provoking exploration of human history, technology, and future.', 17, 0, TRUE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Brothers', 'Alex van Halen', 'Lyrical tale of identity, culture, and emotional self-discovery.', 14, 0, FALSE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Shogun', 'James Clavell', 'Epic historical novel about power struggles in feudal Japan', 13, 0, FALSE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('War', 'Bob Woodward', 'Action-packed adventure of honor, loyalty, and swordsmanship.', 12, 0, FALSE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Academy', 'Patrick Bet-David', 'Insightful guide on leadership, entrepreneurship, and self-development.', 15.75, 0, TRUE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Boyfriend', 'Freida McFadden', 'Psychological thriller uncovering chilling secrets about a lover.', 18.39, 0, FALSE, FALSE, 1001);

INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Atomic Habits', 'James Clear', 'Small habits, big changes: mastering personal growth', 14, 0, FALSE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Twilight', 'Stephenie Mayer', 'Mindset shift: wealth-building through financial education principles.', 13, 0, FALSE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Mockingjay', 'Suzanne Collins', 'Survival, rebellion, and sacrifice in dystopian deadly competition.', 14, 0, FALSE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Martian', 'Andy Weir', 'Stranded astronaut fights for survival on Mars alone.', 16.00, 0, FALSE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Dark State', 'Ken Scudero', 'Suspenseful dystopian thriller involving conspiracies and government control.', 17.00, 0, FALSE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Mad Honey', 'Jodi Picoult,', 'Emotional drama exploring love, secrets, and life-altering truths.', 19, 0, TRUE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Housemaid', ' Freida McFadden', 'Twisted psychological thriller revealing sinister secrets in mansion.', 21, 0, FALSE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Verity', ' Colleen Hoover', 'Dark, unsettling romance full of shocking secrets and deceit.', 14, 0, FALSE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Horse', 'Geraldine Brooks', 'Historical novel intertwining art, science, and a famous racehorse.', 16, 0, FALSE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Trust', 'Hernan Diaz', 'A guide to discovering life''s purpose through Japanese philosophy.', 17, 0, TRUE, FALSE, 1002);

INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Snow Crash', 'Neal Stephenson', 'Cyberpunk chaos: virtual worlds, hackers, and corporate conspiraciesa', 10, 0, FALSE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('East of Eden', 'John Steinbeck', 'Family saga exploring good, evil, and moral choices.', 12, 0, TRUE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Dune', 'Frank Herbert', 'Desert planet, political intrigue, and messianic power struggles', 20, 0, FALSE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Never Lie', 'Freida McFadden', 'Psychological thriller with secrets, lies, and hidden dangers.', 13, 0, FALSE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('November 9', 'Colleen Hoover', 'A romance shaped by annual meetings and unexpected twists.', 17, 0, TRUE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Stranger', 'Albert Camus', 'A tragic tale of love, wealth, and the American Dream.', 19, 0, FALSE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Inmate', 'Freida McFadden', 'A psychological thriller about betrayal, secrets, and survival.', 12, 0, FALSE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('It Ends With Us', 'Colleen Hoover', 'Powerful story about love, heartbreak, and breaking toxic cycles.', 15, 0, FALSE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('American Gods', 'Neil Gaiman', 'Mythical journey blending ancient gods and modern American culture.', 11, 0, TRUE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Teacher', 'Freida McFadden', 'Suspenseful thriller involving dark secrets within a school setting.', 14, 0, FALSE, FALSE, 1003);

INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Finding Me', 'Viola Davis', 'A raw, powerful memoir of survival, resilience, and triumph.',17, 0, FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('If You Tell', 'Gregg Olsen', 'Chilling true crime story of sisters surviving family abuse.', 14, 0, TRUE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Rewired', 'Erica Spiegelman', 'A self-help guide for addiction recovery and personal transformation.', 16, 0, FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Vaccine', 'Joe miller', 'Inside story of race to develop COVID-19 vaccine.',15, 0, FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Wingmen', 'Adam Lazarus', 'Gripping account of fighter pilots during the Korean War.',11, 0, TRUE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Iron Heart', ' Nancy Dougherty', 'Biography of Hitler’s deputy, Heinrich Himmler, exploring his psyche.',19, 0, FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Think Again', ' Adam Grant', 'A fresh look at rethinking ideas and embracing mental flexibility.',10, 0, FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('You Never Know', ' Tom Selleck', 'An intriguing mystery novel about secrets and unexpected discoveries.',12, 0, FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Zero Fail', 'Carol Leonnig', 'Inside the U.S. Secret Service and its challenges through history.',16, 0, FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Warsaw Fury', 'Michael Reit', 'Historical fiction set during WWII, focused on survival and resistance.',15, 0, TRUE, FALSE, 1004);

INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Divergent', 'Veronica Roth', 'Dystopian novel of identity, rebellion, and societal faction divisions.',16, 0, TRUE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Untie Me', 'Tahreh Mafi', 'Emotional tension, forbidden love, and broken trust', 11, 0, TRUE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Fireborne', 'Rosaria Munda', 'Dragonriders navigating revolution, loyalty, and political power', 10, 0, FALSE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Cruel Crown', 'Victoria Aveyard', 'Prequel novellas exploring power, loyalty, and rebellion.',12, 0, FALSE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Escape Room', 'Maren Stoffels', 'Thrilling mystery as friends face dark secrets in games.',18, 0, FALSE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Recruitment', 'K a Riley', 'Dystopian adventure of survival and resistance against oppressive regime.',11, 0, FALSE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Red Rising', 'Pierce Brown', 'Epic sci-fi rebellion within a brutal caste-driven society.',15, 0, TRUE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Lake', 'Natasha Preston', 'Suspenseful mystery where summer camp secrets turn deadly.',14, 0, FALSE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('The Obsession', 'Jesse Q Sutanto', 'Dark thriller involving stalkers, lies, and dangerous obsession.',19, 0, FALSE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public, is_featured, category_id) VALUES ('Animal Farm', 'George Orwell', 'Heart-wrenching love story between two teens battling cancer.',16, 0, FALSE, FALSE, 1005);
