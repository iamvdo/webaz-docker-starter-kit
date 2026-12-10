-- Données de démonstration : les points sont des repères de jeu approximatifs,
-- pas des coordonnées d'accès aux voies d'escalade.
CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS spots (
    id INTEGER PRIMARY KEY,
    nom TEXT NOT NULL,
    region TEXT NOT NULL,
    departement TEXT NOT NULL,
    type_escalade TEXT NOT NULL,
    titre TEXT NOT NULL,
    enigme TEXT NOT NULL,
    indice TEXT NOT NULL,
    description TEXT NOT NULL,
    chiffre INTEGER NOT NULL CHECK (chiffre BETWEEN 0 AND 9),
    zoom_min INTEGER NOT NULL DEFAULT 12 CHECK (zoom_min BETWEEN 10 AND 18),
    photo TEXT,
    geom geometry(Point, 4326) NOT NULL
);

INSERT INTO spots (id, nom, region, departement, type_escalade, titre, enigme, indice, description, chiffre, zoom_min, photo, geom) VALUES
(1, 'Fontainebleau –  Coquibus Rumont - Soudain Seul', 'Île-de-France', 'Seine-et-Marne (77)', 'Bloc', 'La forêt mystérieuse', 'Je suis dans le département 77, au sud de Paris. Mes rochers de grès sont cachés dans une grande forêt. Retrouve le secteur du Coquibus Rumont.', 'Cherche entre Milly-la-Forêt et Arbonne-la-Forêt, au nord de la D837.', 'Soudain Seul 9a ouvert par le belge Simon Lorenzi en 2021. Un des bloc les plus durs de la forêt, coté à 9A', 4, 14, "soudain_seul.jpg", ST_SetSRID(ST_MakePoint(2.5062947,48.4104619),4326)),
(2, 'Gorges du Verdon – la Ramirole - DNA', 'Provence-Alpes-Côte d''Azur', 'Alpes-de-Haute-Provence (04)', 'Grande voie', 'Au fil de l''eau', 'Une rivière a creusé de grandes gorges entre le Var et les Alpes-de-Haute-Provence. Cherche le village de La Palud-sur-Verdon.', 'Le village se trouve à l''est du lac de Sainte-Croix.', 'DNA est la voie la plus difficile de France et fait partie des quatre 9c dans le monde', 7, 14, "dna.jpg", ST_SetSRID(ST_MakePoint(6.360556,43.734444),4326)),
(3, 'Calanques – Sormiou', 'Provence-Alpes-Côte d''Azur', 'Bouches-du-Rhône (13)', 'Falaise', 'La mer et le calcaire', 'Au sud de Marseille, une calanque au nom de Sormiou abrite des falaises au bord de la Méditerranée. Retrouve cette anse.', 'Cherche au sud du quartier des Baumettes, vers 43,21° N.', 'Les Calanques offrent des paysages maritimes et des falaises calcaires.', 2, 14, "dna.jpg", ST_SetSRID(ST_MakePoint(5.420,43.212),4326)),
(4, 'Orpierre', 'Provence-Alpes-Côte d''Azur', 'Hautes-Alpes (05)', 'Falaise', 'Le village des grimpeurs', 'Dans les Hautes-Alpes, un village au nom évoquant la pierre est dominé par des falaises. Il est situé au sud de Serres.', 'Cherche à l''ouest de Laragne-Montéglin.', 'Orpierre est un village connu pour ses falaises équipées.', 6, 14, "dna.jpg", ST_SetSRID(ST_MakePoint(5.693,44.313),4326))
ON CONFLICT (id) DO NOTHING;
