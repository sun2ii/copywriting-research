// ====================
// FONT COLLECTION (organized by vibe) - 500 fonts
// ====================

const fontsByVibe = {
  coding: [
    // Google Fonts + CDN-hosted free monospace fonts
    'Fira Code', 'JetBrains Mono', 'Source Code Pro', 'IBM Plex Mono',
    'Inconsolata', 'Roboto Mono', 'Ubuntu Mono', 'Space Mono',
    'Overpass Mono', 'Red Hat Mono', 'Martian Mono', 'Fira Mono',
    'Cascadia Code', 'Cascadia Mono', 'Recursive',
    // Additional via CDN
    'Hack', 'Iosevka', 'Victor Mono', 'Fantasque Sans Mono', 'Mononoki',
    // Google Fonts only
    'Anonymous Pro', 'Azeret Mono', 'B612 Mono', 'Chivo Mono', 'Cousine',
    'Courier Prime', 'Cutive Mono', 'DM Mono', 'Fragment Mono', 'Fragment Mono SC',
    'Geist Mono', 'Intel One Mono', 'Kode Mono', 'Lilex', 'Major Mono Display',
    'Monofett', 'Nanum Gothic Coding', 'Noto Sans Mono', 'Nova Mono',
    'Oxygen Mono', 'PT Mono', 'Share Tech Mono', 'Sometype Mono',
    'Spline Sans Mono', 'Syne Mono', 'VT323', 'Xanh Mono',
    'M PLUS 1 Code', 'M PLUS Code Latin', 'Atkinson Hyperlegible Mono',
    'Libertinus Keyboard', 'Libertinus Mono'
  ],

  business: [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Work Sans',
    'DM Sans', 'Manrope', 'Public Sans', 'Red Hat Display', 'Karla',
    'Barlow', 'Archivo', 'Cabin', 'Hind', 'Asap', 'Oxygen', 'Ubuntu',
    'Noto Sans', 'PT Sans', 'Fira Sans', 'Source Sans 3', 'IBM Plex Sans',
    'Heebo', 'Nunito Sans', 'Figtree', 'Be Vietnam Pro', 'Schibsted Grotesk',
    'Commissioner', 'Hanken Grotesk', 'Overpass', 'Encode Sans', 'Jost',
    'Maven Pro', 'Exo', 'Almarai', 'Gothic A1', 'Didact Gothic',
    'Saira Condensed', 'Prompt', 'Sarabun', 'Signika', 'Oxanium',
    'League Spartan', 'Albert Sans', 'Red Hat Text', 'Instrument Sans',
    'Arimo', 'Tinos', 'Cousine', 'Mukta', 'Hind Madurai', 'Hind Siliguri',
    'Hind Vadodara', 'Chivo', 'Kanit', 'Tajawal', 'Alef', 'Assistant',
    'Harmattan', 'Amiri', 'Cairo', 'IBM Plex Arabic', 'Noto Sans Arabic',
    'Syne', 'Marcellus', 'Pontano Sans', 'Magra', 'Telex', 'Text Me One',
    'ABeeZee', 'Actor', 'Electrolize', 'Armata', 'Molengo',
    // Additional business fonts
    'Titillium Web', 'Fjalla One', 'Yanone Kaffeesatz', 'Source Sans Pro',
    'Dosis', 'Abel', 'Varela', 'News Cycle', 'Questrial', 'Josefin Sans',
    'Ropa Sans', 'Cuprum', 'Sintony', 'Basic', 'Pathway Gothic One',
    'Martel Sans', 'Mada', 'Tauri', 'Economica', 'Average Sans', 'Copse',
    'Alike', 'Gudea', 'Convergence', 'Kreon', 'Lekton', 'Sarala',
    'Andika', 'Puritan', 'Orienta', 'Gafata', 'Mallanna', 'Rambla',
    'Mako', 'Shanti', 'Rosario', 'Istok Web', 'Gudea', 'Tenor Sans',
    'Numans', 'Cantora One', 'Share', 'Metrophobic', 'Michroma',
    'Marvel', 'Wire One', 'Belleza', 'Carme', 'Duru Sans', 'Nobile',
    'Englebert', 'Forum', 'Spinnaker', 'Port Lligat Sans', 'Seymour One',
    'Gidugu', 'NTR', 'Mandali', 'Ramabhadra', 'Lakki Reddy', 'Tenali Ramakrishna',
    'Sree Krushnadevaraya', 'Suravaram', 'Peddana', 'Dhurjati', 'Gurajada',
    'Mallanna', 'Suranna', 'Raviprakash', 'Sumana', 'Amiko', 'Imprima',
    'Varta', 'Lateef', 'Markazi Text', 'Scheherazade New', 'Reem Kufi',
    'Changa', 'Harmattan', 'Lemonada', 'Katibeh', 'Lalezar', 'Rakkas',
    'Aref Ruqaa', 'Reem Kufi Fun', 'Marhey', 'Readex Pro', 'Sora',
    'Epilogue', 'Lexend Deca', 'Lexend Exa', 'Lexend Giga', 'Lexend Mega',
    'Lexend Peta', 'Lexend Tera', 'Lexend Zetta', 'DM Sans', 'Plus Jakarta Sans',
    'Golos Text', 'Wix Madefor Text', 'Familjen Grotesk', 'Onest', 'Geist',
    'Schibsted Grotesk', 'Host Grotesk', 'General Sans', 'Bricolage Grotesque',
    'Space Grotesk', 'Cabinet Grotesk', 'Supreme', 'Outfit', 'Sora',
    'Radio Canada', 'Fragment Mono', 'Red Hat Display', 'Anybody', 'Manrope',
    'Azeret Mono', 'Petrona', 'Recursive', 'Bellota Text', 'Darker Grotesque',
    'Hind Guntur', 'B612', 'Pavanam', 'Kodchasan', 'Chakra Petch',
    'Thasadith', 'Mitr', 'Pridi', 'Krub', 'Charmonman', 'Fahkwang',
    'K2D', 'KoHo', 'Sriracha', 'Mali', 'Niramit', 'Bai Jamjuree',
    'Charm', 'Itim', 'Trirong', 'Pattaya', 'Athiti', 'Kanit',
    'Sarabun', 'Prompt',
    // Massive expansion from Google Fonts repo
    'Aboreto', 'Acme', 'Actor', 'Adamina', 'Advent Pro', 'Afacad', 'Afacad Flux',
    'Agdasima', 'Akatab', 'Akshar', 'Aladin', 'Alata', 'Alatsi', 'Aldrich',
    'Alexandria', 'Alkalami', 'Alkatra', 'Allan', 'Allerta', 'Allerta Stencil',
    'Almarai', 'Almendra', 'Almendra Display', 'Almendra SC', 'Amarante', 'Amaranth',
    'Amethysta', 'Amiko', 'Amita', 'Anaheim', 'Andada', 'Andika', 'Anek Bangla',
    'Anek Devanagari', 'Anek Gujarati', 'Anek Gurmukhi', 'Anek Kannada', 'Anek Latin',
    'Anek Malayalam', 'Anek Odia', 'Anek Tamil', 'Anek Telugu', 'Angkor', 'Annapurna SIL',
    'Anta', 'Antic', 'Antic Didone', 'Antic Slab', 'Anton', 'Anton SC', 'Antonio',
    'Anuphan', 'Anybody', 'Arapey', 'Arbutus', 'Arbutus Slab', 'Archivo', 'Archivo Black',
    'Archivo Narrow', 'Arima', 'Arimo', 'Arizonia', 'Armata', 'Arsenal', 'Arsenal SC',
    'Artifika', 'Arvo', 'Arya', 'Asap', 'Asap Condensed', 'Asar', 'Asset', 'Assistant',
    'Asul', 'Athiti', 'Atkinson Hyperlegible', 'Atkinson Hyperlegible Next', 'Atma',
    'Audiowide', 'Autour One', 'Average', 'Average Sans', 'Averia Gruesa Libre',
    'Averia Libre', 'Averia Sans Libre', 'Averia Serif Libre', 'Azeret Mono', 'B612',
    'Bad Script', 'Bahiana', 'Bahianita', 'Bai Jamjuree', 'Bakbak One', 'Ballet',
    'Balsamiq Sans', 'Balthazar', 'Bangers', 'Barlow', 'Barlow Condensed',
    'Barlow Semi Condensed', 'Barriecito', 'Barrio', 'Basic', 'Baskervville',
    'Baskervville SC', 'Battambang', 'Baumans', 'Bayon', 'Be Vietnam Pro',
    'Bebas Neue', 'Belgrano', 'Bellefair', 'Belleza', 'Bellota', 'Bellota Text',
    'BenchNine', 'Benne', 'Bentham', 'Besley', 'Bevan', 'BIZ UDGothic',
    'BIZ UDMincho', 'BIZ UDPGothic', 'BIZ UDPMincho', 'Bigelow Rules', 'Bigshot One',
    'Bilbo', 'Bilbo Swash Caps', 'BioRhyme', 'BioRhyme Expanded', 'Biryani', 'Bitter',
    'Black And White Picture', 'Black Han Sans', 'Black Ops One', 'Blaka', 'Blaka Hollow',
    'Blaka Ink', 'Blinker', 'Bodoni Moda', 'Bodoni Moda SC', 'Bokor', 'Bokor',
    'Bon Bon', 'Bonheur Royale', 'Boogaloo', 'Borel', 'Bowlby One', 'Bowlby One SC',
    'Braah One', 'Brawler', 'Bree Serif', 'Bricolage Grotesque', 'Briem Hand',
    'Bruno Ace', 'Bruno Ace SC', 'Brygada 1918', 'Bubblegum Sans', 'Bubbler One',
    'Buda', 'Buenard', 'Bungee', 'Bungee Hairline', 'Bungee Inline', 'Bungee Outline',
    'Bungee Shade', 'Bungee Spice', 'Bungee Tint', 'Butcherman', 'Butterfly Kids',
    'Cabin', 'Cabin Condensed', 'Cabin Sketch', 'Cactus Classical Serif',
    'Caesar Dressing', 'Cagliostro', 'Cairo', 'Cairo Play', 'Caladea', 'Calistoga',
    'Calligraffitti', 'Cambay', 'Cambo', 'Candal', 'Cantarell', 'Cantata One',
    'Cantora One', 'Caprasimo', 'Capriola', 'Caramel', 'Carattere', 'Cardo',
    'Carlito', 'Carme', 'Carrois Gothic', 'Carrois Gothic SC', 'Carter One',
    'Castoro', 'Castoro Titling', 'Catamaran', 'Caudex', 'Caveat', 'Caveat Brush',
    'Cedarville Cursive', 'Ceviche One', 'Chakra Petch', 'Changa', 'Changa One',
    'Chango', 'Charis SIL', 'Charm', 'Charmonman', 'Chathura', 'Chau Philomene One',
    'Chela One', 'Chelsea Market', 'Chenla', 'Cherish', 'Cherry Bomb One',
    'Cherry Swash', 'Chewy', 'Chicle', 'Chilanka', 'Chivo', 'Chivo Mono',
    'Chokokutai', 'Chonburi', 'Cinzel', 'Cinzel Decorative', 'Climate Crisis',
    'Coda', 'Codystar', 'Coiny', 'Combo', 'Comfortaa', 'Comforter', 'Comforter Brush',
    'Comic Neue', 'Coming Soon', 'Comme', 'Commissioner', 'Concert One', 'Condiment',
    'Content', 'Contrail One', 'Convergence', 'Cookie', 'Copse', 'Corben', 'Corinthia',
    'Cormorant', 'Cormorant Garamond', 'Cormorant Infant', 'Cormorant SC',
    'Cormorant Unicase', 'Cormorant Upright', 'Courgette', 'Courier Prime', 'Cousine',
    'Coustard', 'Covered By Your Grace', 'Crafty Girls', 'Creepster', 'Crete Round',
    'Crimson Pro', 'Crimson Text', 'Croissant One', 'Crushed', 'Cuprum', 'Cute Font',
    'Cutive', 'Cutive Mono', 'Dai Banna SIL'
  ],

  elegant: [
    'Playfair Display', 'Bodoni Moda', 'Cormorant Garamond', 'DM Serif Display',
    'EB Garamond', 'Libre Baskerville', 'Lora', 'Crimson Text', 'Spectral',
    'Cardo', 'Newsreader', 'Alike', 'Unna', 'Vollkorn', 'Old Standard TT',
    'Fanwood Text', 'Cinzel', 'Yeseva One', 'Marcellus', 'Cormorant',
    'Bellefair', 'Frank Ruhl Libre', 'Vesper Libre', 'Bentham', 'Rufina',
    'Amethysta', 'Poly', 'Gabriela', 'Martel', 'Rozha One', 'Suranna',
    'Forum', 'Prata', 'Pridi', 'Caudex', 'Radley', 'GFS Didot',
    'Gentium Book Plus', 'Lustria', 'Oranienbaum', 'Adamina', 'Trirong',
    'Yrsa', 'Alice', 'Gilda Display', 'Abhaya Libre', 'Ledger', 'Nanum Myeongjo',
    'Karma', 'Sumana', 'Rasa', 'Artifika', 'Andada Pro', 'Castoro',
    'Crimson Pro', 'Alegreya', 'Brygada 1918', 'Fraunces', 'Literata',
    'Noto Serif', 'Brawler', 'Halant', 'Taviraj', 'Kalam', 'Arapey',
    'Coustard', 'Belgrano', 'Podkova', 'Rosarivo', 'Tinos',
    // Additional elegant fonts
    'Libre Caslon Text', 'Libre Caslon Display', 'Sorts Mill Goudy', 'Gentium Plus',
    'Quattrocento', 'Libre Franklin', 'Calligraffitti', 'Tangerine', 'Yesteryear',
    'Cookie', 'Parisienne', 'Allura', 'Great Vibes', 'Pinyon Script', 'Sacramento',
    'Alex Brush', 'Mr Dafoe', 'Rochester', 'Monsieur La Doulaise', 'Mr De Haviland',
    'Mrs Saint Delafield', 'Mrs Sheppards', 'Engagement', 'Herr Von Muellerhoff',
    'La Belle Aurore', 'League Script', 'Meddon', 'Norican', 'Ruthie',
    'Stalemate', 'Sofia', 'Euphoria Script', 'Aguafina Script', 'Italianno',
    'Marck Script', 'Meie Script', 'Merienda', 'Niconne', 'Rouge Script',
    'Seaweed Script', 'Stalemate', 'Vibur', 'Waiting for the Sunrise',
    'Cedarville Cursive', 'Zeyada', 'Julee', 'Redressed', 'Over the Rainbow',
    'Dawning of a New Day', 'Loved by the King', 'Give You Glory',
    'Carattere', 'Birthstone', 'Birthstone Bounce', 'Festive', 'Inspiration',
    'Lavishly Yours', 'Luxurious Roman', 'Luxurious Script', 'Mea Culpa',
    'Moon Dance', 'Petemoss', 'Smooch', 'Tai Heritage Pro', 'Whisper',
    'Amita', 'Abhaya Libre', 'Inknut Antiqua', 'Tiro Devanagari Hindi',
    'Tiro Devanagari Marathi', 'Tiro Devanagari Sanskrit', 'Tiro Bangla',
    'Tiro Gurmukhi', 'Tiro Kannada', 'Tiro Tamil', 'Tiro Telugu',
    'BIZ UDPMincho', 'BIZ UDMincho', 'Kaisei Decol', 'Kaisei HarunoUmi',
    'Kaisei Opti', 'Kaisei Tokumin', 'Klee One', 'Kosugi Maru', 'Kosugi',
    'Murecho', 'Noto Serif JP', 'Shippori Mincho', 'Shippori Mincho B1',
    'Yuji Boku', 'Yuji Mai', 'Yuji Syuku', 'Zen Antique', 'Zen Antique Soft',
    'Zen Old Mincho', 'Vollkorn SC', 'Cormorant Infant', 'Cormorant SC',
    'Cormorant Unicase', 'Cormorant Upright', 'Sorts Mill Goudy', 'Merriweather',
    'Noticia Text', 'Gelasio', 'Source Serif 4', 'Source Serif Pro',
    // Massive expansion - elegant/script/serif fonts
    'Italiana', 'Italianno', 'Jacques Francois', 'Jacques Francois Shadow',
    'Jaldi', 'Jim Nightshade', 'Jomhuria', 'Jomolhari', 'Josefin Sans', 'Josefin Slab',
    'Jost', 'Judson', 'Julee', 'Julius Sans One', 'Junge', 'Jura',
    'Just Me Again Down Here', 'Kadwa', 'Kaisei Decol', 'Kaisei HarunoUmi',
    'Kaisei Opti', 'Kaisei Tokumin', 'Karantina', 'Katibeh', 'Kaushan Script',
    'Kavivanar', 'Kavoon', 'Khand', 'Khmer', 'Khula', 'Kirang Haerang',
    'Kite One', 'Kiwi Maru', 'Klee One', 'Knewave', 'Kodchasan', 'Kode Mono',
    'KoHo', 'Koh Santepheap', 'Kokoro', 'Kolker Brush', 'Konkhmer Sleokchher',
    'Kosugi', 'Kosugi Maru', 'Kotta One', 'Koulen', 'Kranky', 'Kreon',
    'Kristi', 'Krona One', 'Krub', 'Kufam', 'Kulim Park', 'Kumar One',
    'Kumar One Outline', 'Kumbh Sans', 'Kurale', 'La Belle Aurore', 'Labrada',
    'Lacquer', 'Laila', 'Lakki Reddy', 'Lalezar', 'Lancelot', 'Langar',
    'Lateef', 'Lato', 'Lavishly Yours', 'League Gothic', 'League Script',
    'League Spartan', 'Leckerli One', 'Ledger', 'Lekton', 'Lemon', 'Lemonada',
    'Lexend', 'Lexend Deca', 'Lexend Exa', 'Lexend Giga', 'Lexend Mega',
    'Lexend Peta', 'Lexend Tera', 'Lexend Zetta', 'Libre Barcode 128',
    'Libre Barcode 128 Text', 'Libre Barcode 39', 'Libre Barcode 39 Extended',
    'Libre Barcode 39 Extended Text', 'Libre Barcode 39 Text', 'Libre Barcode EAN13 Text',
    'Libre Baskerville', 'Libre Bodoni', 'Libre Caslon Display', 'Libre Caslon Text',
    'Libre Franklin', 'Licorice', 'Life Savers', 'Lilita One', 'Lily Script One',
    'Limelight', 'Linden Hill', 'Linefont', 'Lisu Bosa', 'Literata',
    'Liu Jian Mao Cao', 'Livvic', 'Lobster', 'Lobster Two', 'Lohit Bengali',
    'Lohit Devanagari', 'Lohit Tamil', 'Londrina Outline', 'Londrina Shadow',
    'Londrina Sketch', 'Londrina Solid', 'Long Cang', 'Lora', 'Love Light',
    'Love Ya Like A Sister', 'Loved by the King', 'Lovers Quarrel', 'Lugrasimo',
    'Lumanosimo', 'Lunasima', 'Lusitana', 'Lustria', 'Luxurious Roman',
    'Luxurious Script', 'LXGW Marker Gothic', 'LXGW WenKai Mono TC', 'LXGW WenKai TC',
    'Ma Shan Zheng', 'Macondo', 'Macondo Swash Caps', 'Mada', 'Madimi One',
    'Magra', 'Maiden Orange', 'Maitree', 'Major Mono Display', 'Mako', 'Mali',
    'Mallanna', 'Mandali', 'Manjari', 'Manrope', 'Mansalva', 'Manuale',
    'Marcellus', 'Marcellus SC', 'Marck Script', 'Margarine', 'Marhey',
    'Markazi Text', 'Marko One', 'Marmelad', 'Martel', 'Martel Sans',
    'Martian Mono', 'Marvel', 'Mate', 'Mate SC', 'Maven Pro', 'McLaren',
    'Mea Culpa', 'Meddon', 'MedievalSharp', 'Medula One', 'Meera Inimai',
    'Megrim', 'Meie Script', 'Menbere', 'Meow Script', 'Merge One', 'Merienda',
    'Merriweather', 'Merriweather Sans', 'Mervale Script', 'Metal', 'Metal Mania',
    'Metamorphous', 'Metrophobic', 'Micro 5', 'Micro 5 Charted', 'Milonga',
    'Miltonian', 'Miltonian Tattoo', 'Mina', 'Mingzat', 'Miniver', 'Miriam Libre',
    'Mirza', 'Miss Fajardose', 'Mitr', 'Mochiy Pop One', 'Mochiy Pop P One',
    'Modak', 'Modern Antiqua', 'Moderustic', 'Mogra', 'Mohave', 'Moirai One',
    'Molengo', 'Molle', 'Momo Signature', 'Momotrust Display', 'Momotrust Sans',
    'Mona Sans', 'Monda', 'Monofett', 'Monomakh', 'Monomaniac One', 'Monoton',
    'Monsieur La Doulaise', 'Montaga', 'Montagu Slab', 'Monte Carlo', 'Montserrat',
    'Montserrat Alternates', 'Montserrat Subrayada', 'Montserrat Underline',
    'Moolahlah', 'Mooli', 'Moon Dance', 'Moul', 'Moulpali', 'Mouse Memoirs',
    'Mr Bedfort', 'Mr Dafoe', 'Mr De Haviland', 'Mrs Saint Delafield', 'Mrs Sheppards',
    'Ms Madi', 'Mukta', 'Mukta Mahee', 'Mukta Malar', 'Mukta Vaani', 'Mulish',
    'Munchkin', 'Murecho', 'MuseoModerno', 'My Soul', 'Mynerve', 'Mystery Quest'
  ],

  bold: [
    'Bebas Neue', 'Anton', 'Oswald', 'Archivo Black', 'Teko',
    'Passion One', 'Alfa Slab One', 'Staatliches', 'Bungee',
    'Patua One', 'Calistoga', 'Righteous', 'Impact', 'Russo One',
    'Titan One', 'Ultra', 'Black Ops One', 'Changa', 'Saira Stencil One',
    'Racing Sans One', 'Fugaz One', 'Vast Shadow', 'Rye', 'Special Elite',
    'Bungee Shade', 'Bungee Inline', 'Bungee Outline', 'Bungee Hairline',
    'Kumar One', 'Pirata One', 'Modak', 'Londrina Outline', 'Big Shoulders Display',
    'Big Shoulders Text', 'Stalinist One', 'Black Han Sans', 'Saira Extra Condensed',
    'Chakra Petch', 'Oleo Script Swash Caps', 'Krona One', 'Economica',
    'Sigmar One', 'Acme', 'Squada One', 'Syncopate', 'Zilla Slab Highlight',
    'Graduate', 'Voltaire', 'Fredericka the Great', 'Jacques Francois Shadow',
    'Kranky', 'Sancreek', 'Frijole', 'Carter One', 'Wendy One', 'Expletus Sans',
    // Additional bold fonts
    'Rubik Mono One', 'Palette Mosaic', 'Tilt Warp', 'Tilt Prism', 'Tilt Neon',
    'Bungee Spice', 'Kablammo', 'Rubik Gemstones', 'Rubik Glitch', 'Rubik Pixels',
    'Rubik Burned', 'Rubik Bubbles', 'Rubik Puddles', 'Rubik Vinyl', 'Rubik Wet Paint',
    'Rubik Beastly', 'Rubik Dirt', 'Rubik Distressed', 'Rubik Spray Paint',
    'Rubik Marker Hatch', 'Rubik Maze', 'Rubik Microbe', 'Rubik Moonrocks',
    'Rubik Storm', 'Climate Crisis', 'Foldit', 'Nabla', 'Bungee Tint',
    'Abril Fatface', 'Bowlby One', 'Bowlby One SC', 'Secular One', 'Fredoka One',
    'Lilita One', 'Faster One', 'Exo 2', 'Kanit', 'Audiowide', 'Orbitron',
    'Press Start 2P', 'Monoton', 'Rammetto One', 'Shojumaru', 'Bubblegum Sans',
    'Contrail One', 'Erica One', 'Fascinate', 'Fascinate Inline', 'Galada',
    'Iceberg', 'Jolly Lodger', 'Megrim', 'Metal', 'Prosto One', 'Revalia',
    'Rye', 'Share', 'Snowburst One', 'Sonsie One', 'Underdog', 'Unkempt',
    'Wellfleet', 'Wire One', 'Yellowtail', 'Bungee', 'Fontdiner Swanky',
    'Joti One', 'Kumar One Outline', 'Lakki Reddy', 'Londrina Shadow',
    'Londrina Sketch', 'Londrina Solid', 'Macondo', 'Macondo Swash Caps',
    'McLaren', 'Miltonian', 'Miltonian Tattoo', 'Mountains of Christmas',
    'Mystery Quest', 'Nosifer', 'Poller One', 'Sevillana', 'Vampiro One',
    'Warnes', 'Boogaloo', 'Chewy', 'Concert One', 'Luckiest Guy', 'Playball',
    'Righteous', 'Shrikhand', 'Slackey', 'Asul', 'Gravitas One',
    // More bold/display fonts
    'Nabla', 'Narnoor', 'Neonderthaw', 'New Amsterdam', 'New Rocker', 'News Cycle',
    'Newsreader', 'Niconne', 'Niramit', 'Nixie One', 'Nobile', 'Nokora',
    'Norican', 'Nosifer', 'Notable', 'Nothing You Could Do', 'Noticia Text',
    'Noto Color Emoji', 'Noto Emoji', 'Noto Kufi Arabic', 'Noto Music',
    'Noto Naskh Arabic', 'Noto Nastaliq Urdu', 'Noto Rashi Hebrew', 'Noto Sans',
    'Noto Sans Adlam', 'Noto Sans Adlam Unjoined', 'Noto Sans Anatolian Hieroglyphs',
    'Noto Sans Arabic', 'Noto Sans Armenian', 'Noto Sans Avestan', 'Noto Sans Balinese',
    'Noto Sans Bamum', 'Noto Sans Bassa Vah', 'Noto Sans Batak', 'Noto Sans Bengali',
    'Noto Sans Bhaiksuki', 'Noto Sans Brahmi', 'Noto Sans Buginese', 'Noto Sans Buhid',
    'Noto Sans Canadian Aboriginal', 'Noto Sans Carian', 'Noto Sans Caucasian Albanian',
    'Noto Sans Chakma', 'Noto Sans Cham', 'Noto Sans Cherokee', 'Noto Sans Chorasmian',
    'Noto Sans Coptic', 'Noto Sans Cuneiform', 'Noto Sans Cypriot', 'Noto Sans Cypro Minoan',
    'Noto Sans Deseret', 'Noto Sans Devanagari', 'Noto Sans Duployan', 'Noto Sans Egyptian Hieroglyphs',
    'Noto Sans Elbasan', 'Noto Sans Elymaic', 'Noto Sans Ethiopic', 'Noto Sans Georgian',
    'Noto Sans Glagolitic', 'Noto Sans Gothic', 'Noto Sans Grantha', 'Noto Sans Gujarati',
    'Noto Sans Gunjala Gondi', 'Noto Sans Gurmukhi', 'Noto Sans HK', 'Noto Sans Hanifi Rohingya',
    'Noto Sans Hanunoo', 'Noto Sans Hatran', 'Noto Sans Hebrew', 'Noto Sans Imperial Aramaic',
    'Noto Sans Indic Siyaq Numbers', 'Noto Sans Inscriptional Pahlavi', 'Noto Sans Inscriptional Parthian',
    'Noto Sans Javanese', 'Noto Sans JP', 'Noto Sans Kaithi', 'Noto Sans Kannada',
    'Noto Sans Kawi', 'Noto Sans Kayah Li', 'Noto Sans Kharoshthi', 'Noto Sans Khmer',
    'Noto Sans Khojki', 'Noto Sans Khudawadi', 'Noto Sans KR', 'Noto Sans Lao',
    'Noto Sans Lao Looped', 'Noto Sans Lepcha', 'Noto Sans Limbu', 'Noto Sans Linear A',
    'Noto Sans Linear B', 'Noto Sans Lisu', 'Noto Sans Lycian', 'Noto Sans Lydian',
    'Noto Sans Mahajani', 'Noto Sans Malayalam', 'Noto Sans Mandaic', 'Noto Sans Manichaean',
    'Noto Sans Marchen', 'Noto Sans Masaram Gondi', 'Noto Sans Math', 'Noto Sans Mayan Numerals',
    'Noto Sans Medefaidrin', 'Noto Sans Meetei Mayek', 'Noto Sans Mende Kikakui',
    'Noto Sans Meroitic', 'Noto Sans Miao', 'Noto Sans Modi', 'Noto Sans Mongolian',
    'Noto Sans Mro', 'Noto Sans Multani', 'Noto Sans Myanmar', 'Noto Sans NKo',
    'Noto Sans Nabataean', 'Noto Sans Nag Mundari', 'Noto Sans Nandinagari', 'Noto Sans New Tai Lue',
    'Noto Sans Newa', 'Noto Sans Nushu', 'Noto Sans Ogham', 'Noto Sans Ol Chiki',
    'Noto Sans Old Hungarian', 'Noto Sans Old Italic', 'Noto Sans Old North Arabian',
    'Noto Sans Old Permic', 'Noto Sans Old Persian', 'Noto Sans Old Sogdian',
    'Noto Sans Old South Arabian', 'Noto Sans Old Turkic', 'Noto Sans Oriya',
    'Noto Sans Osage', 'Noto Sans Osmanya', 'Noto Sans Pahawh Hmong', 'Noto Sans Palmyrene',
    'Noto Sans Pau Cin Hau', 'Noto Sans Phags Pa', 'Noto Sans Phoenician',
    'Noto Sans Psalter Pahlavi', 'Noto Sans Rejang', 'Noto Sans Runic', 'Noto Sans SC',
    'Noto Sans Samaritan', 'Noto Sans Saurashtra', 'Noto Sans Sharada', 'Noto Sans Shavian',
    'Noto Sans Siddham', 'Noto Sans SignWriting', 'Noto Sans Sinhala', 'Noto Sans Sogdian',
    'Noto Sans Sora Sompeng', 'Noto Sans Soyombo', 'Noto Sans Sundanese', 'Noto Sans Syloti Nagri',
    'Noto Sans Symbols', 'Noto Sans Symbols 2', 'Noto Sans Syriac', 'Noto Sans Syriac Eastern',
    'Noto Sans TC', 'Noto Sans Tagalog', 'Noto Sans Tagbanwa', 'Noto Sans Tai Le',
    'Noto Sans Tai Tham', 'Noto Sans Tai Viet', 'Noto Sans Takri', 'Noto Sans Tamil',
    'Noto Sans Tamil Supplement', 'Noto Sans Tangsa', 'Noto Sans Telugu', 'Noto Sans Thaana',
    'Noto Sans Thai', 'Noto Sans Thai Looped', 'Noto Sans Tifinagh', 'Noto Sans Tirhuta',
    'Noto Sans Ugaritic', 'Noto Sans Vai', 'Noto Sans Vithkuqi', 'Noto Sans Wancho',
    'Noto Sans Warang Citi', 'Noto Sans Yi', 'Noto Sans Zanabazar Square', 'Noto Serif',
    'Noto Serif Ahom', 'Noto Serif Armenian', 'Noto Serif Balinese', 'Noto Serif Bengali',
    'Noto Serif Devanagari', 'Noto Serif Display', 'Noto Serif Dogra', 'Noto Serif Ethiopic',
    'Noto Serif Georgian', 'Noto Serif Grantha', 'Noto Serif Gujarati', 'Noto Serif Gurmukhi',
    'Noto Serif Hebrew', 'Noto Serif HK', 'Noto Serif JP', 'Noto Serif Kannada',
    'Noto Serif Khmer', 'Noto Serif Khojki', 'Noto Serif KR', 'Noto Serif Lao',
    'Noto Serif Makasar', 'Noto Serif Malayalam', 'Noto Serif Myanmar', 'Noto Serif NP Hmong',
    'Noto Serif Old Uyghur', 'Noto Serif Oriya', 'Noto Serif Ottoman Siyaq', 'Noto Serif SC',
    'Noto Serif Sinhala', 'Noto Serif Tamil', 'Noto Serif Tangut', 'Noto Serif TC',
    'Noto Serif Telugu', 'Noto Serif Thai', 'Noto Serif Tibetan', 'Noto Serif Toto',
    'Noto Serif Vithkuqi', 'Noto Serif Yezidi', 'Noto Traditional Nushu', 'Nova Cut',
    'Nova Flat', 'Nova Mono', 'Nova Oval', 'Nova Round', 'Nova Script', 'Nova Slim',
    'Nova Square', 'Numans', 'Nunito', 'Nunito Sans', 'Nuosu SIL'
  ],

  minimal: [
    'Inter', 'Raleway', 'Outfit', 'Sora', 'Epilogue', 'Lexend',
    'Manrope', 'DM Sans', 'Plus Jakarta Sans', 'Questrial',
    'Varela Round', 'Cantarell', 'Mulish', 'Quicksand', 'Poppins',
    'Nunito', 'Comfortaa', 'Rubik', 'Jost', 'Urbanist', 'Space Grotesk',
    'Red Hat Display', 'Karla', 'Lato', 'Montserrat', 'Open Sans',
    'Work Sans', 'Cabin', 'Barlow', 'Hind', 'Oxygen', 'Ubuntu',
    'Noto Sans', 'Fira Sans', 'Source Sans 3', 'IBM Plex Sans',
    'Public Sans', 'Heebo', 'Figtree', 'Be Vietnam Pro', 'Commissioner',
    'Hanken Grotesk', 'Overpass', 'Encode Sans', 'Maven Pro',
    'Gudea', 'Muli', 'Nunito Sans', 'Catamaran', 'Archivo Narrow',
    'Assistant', 'Tajawal', 'Alef', 'Cairo', 'Amiri', 'Nanum Gothic',
    'Sen', 'Spartan', 'Alata', 'Saira', 'Niramit', 'Athiti',
    'K2D', 'Bai Jamjuree', 'Sarabun', 'Titillium Web', 'Signika Negative',
    // Additional minimal fonts
    'Noto Sans Display', 'Noto Sans HK', 'Noto Sans JP', 'Noto Sans KR',
    'Noto Sans SC', 'Noto Sans TC', 'M PLUS 1p', 'M PLUS Rounded 1c',
    'M PLUS 1', 'M PLUS 2', 'M PLUS Code Latin', 'Sawarabi Gothic', 'Sawarabi Mincho',
    'Zen Kaku Gothic Antique', 'Zen Kaku Gothic New', 'Zen Maru Gothic',
    'Nanum Gothic Coding', 'IBM Plex Sans KR', 'IBM Plex Sans Thai',
    'Hind Guntur', 'Hind Jalandhar', 'Mukta Mahee', 'Mukta Malar', 'Mukta Vaani',
    'Baloo 2', 'Baloo Bhai 2', 'Baloo Bhaijaan 2', 'Baloo Bhaina 2', 'Baloo Chettan 2',
    'Baloo Da 2', 'Baloo Paaji 2', 'Baloo Tamma 2', 'Baloo Tammudu 2', 'Baloo Thambi 2',
    'Hind', 'Pavanam', 'Kosugi', 'Kosugi Maru', 'Rounded Mplus 1c',
    'Stick', 'Stick No Bills', 'M PLUS 1 Code', 'DotGothic16', 'RocknRoll One',
    'New Tegomin', 'Dela Gothic One', 'Hachi Maru Pop', 'Potta One', 'Train One',
    'Rampart One', 'Yomogi', 'Reggae One', 'Kiwi Maru', 'IBM Plex Sans Condensed',
    'IBM Plex Sans Devanagari', 'IBM Plex Sans Hebrew', 'IBM Plex Sans JP',
    'Work Sans', 'Varta', 'Almarai', 'Alata', 'Albert Sans', 'Archivo',
    'Chivo', 'Exo', 'Kanit', 'Prompt', 'Thasadith', 'Mitr', 'Fahkwang',
    'KoHo', 'Kodchasan', 'Charm', 'Charmonman', 'Krub', 'Chakra Petch',
    'Sarabun', 'Pridi', 'Athiti', 'Bai Jamjuree', 'K2D', 'Mali', 'Niramit',
    'Itim', 'Sriracha', 'Trirong', 'Pattaya', 'Gothic A1', 'Do Hyeon',
    'Black Han Sans', 'Nanum Gothic', 'Nanum Myeongjo', 'Nanum Pen Script',
    'Nanum Brush Script', 'Sunflower', 'Stylish', 'Jua', 'Gamja Flower',
    'Cute Font', 'Yeon Sung', 'Gaegu', 'Poor Story', 'Single Day',
    'East Sea Dokdo', 'Hi Melody', 'Gugi', 'Song Myung', 'Dokdo',
    'Hahmlet', 'Nanum Myeongjo', 'Gowun Batang', 'Gowun Dodum', 'Black And White Picture',
    // More minimal/clean sans-serif fonts
    'Offside', 'Oi', 'Old Standard TT', 'Oldenburg', 'Ole', 'Oleo Script',
    'Oleo Script Swash Caps', 'Onest', 'Oooh Baby', 'Open Sans', 'Oranienbaum',
    'Orbit', 'Orbitron', 'Oregano', 'Orelega One', 'Orienta', 'Original Surfer',
    'Oswald', 'Outfit', 'Over the Rainbow', 'Overlock', 'Overlock SC', 'Overpass',
    'Overpass Mono', 'Ovo', 'Oxanium', 'Oxygen', 'Oxygen Mono', 'Pacifico',
    'Padauk', 'Padyakke Expanded One', 'Palanquin', 'Palanquin Dark', 'Palette Mosaic',
    'Pangolin', 'Paprika', 'Parisienne', 'Passero One', 'Passion One', 'Passions Conflict',
    'Pathway Extreme', 'Pathway Gothic One', 'Patrick Hand', 'Patrick Hand SC',
    'Pattaya', 'Patua One', 'Pavanam', 'Paytone One', 'Peddana', 'Peralta',
    'Permanent Marker', 'Petemoss', 'Petit Formal Script', 'Petrona', 'Philosopher',
    'Phudu', 'Piazzolla', 'Piedra', 'Pinyon Script', 'Pirata One', 'Pixelify Sans',
    'Plaster', 'Play', 'Playfair', 'Playfair Display', 'Playfair Display SC',
    'Playpen Sans', 'Playwrite AR', 'Playwrite AT', 'Playwrite AU NSW', 'Playwrite AU QLD',
    'Playwrite AU SA', 'Playwrite AU TAS', 'Playwrite AU VIC', 'Playwrite BE VLG',
    'Playwrite BE WAL', 'Playwrite BR', 'Playwrite CA', 'Playwrite CL', 'Playwrite CO',
    'Playwrite CU', 'Playwrite CZ', 'Playwrite DE Grund', 'Playwrite DE LA',
    'Playwrite DE SAS', 'Playwrite DE VA', 'Playwrite DK Loopet', 'Playwrite DK Uloopet',
    'Playwrite ES', 'Playwrite ES Deco', 'Playwrite FR Moderne', 'Playwrite FR Trad',
    'Playwrite GB J', 'Playwrite GB S', 'Playwrite HR', 'Playwrite HR Lijeva',
    'Playwrite HU', 'Playwrite ID', 'Playwrite IE', 'Playwrite IN', 'Playwrite IS',
    'Playwrite IT Moderna', 'Playwrite IT Trad', 'Playwrite MX', 'Playwrite NG Modern',
    'Playwrite NL', 'Playwrite NO', 'Playwrite NZ', 'Playwrite PE', 'Playwrite PL',
    'Playwrite PT', 'Playwrite RO', 'Playwrite SK', 'Playwrite TZ', 'Playwrite US Modern',
    'Playwrite US Trad', 'Playwrite VN', 'Playwrite ZA', 'Plus Jakarta Sans',
    'Podkova', 'Poiret One', 'Poller One', 'Poltawski Nowy', 'Poly', 'Pompiere',
    'Pontano Sans', 'Poor Story', 'Poppins', 'Port Lligat Sans', 'Port Lligat Slab',
    'Potta One', 'Pragati Narrow', 'Praise', 'Prata', 'Preahvihear', 'Press Start 2P',
    'Pridi', 'Princess Sofia', 'Prociono', 'Prompt', 'Prosto One', 'Protest Guerrilla',
    'Protest Revolution', 'Protest Riot', 'Protest Strike', 'Proza Libre',
    'Public Sans', 'Puppies Play', 'Puritan', 'Purple Purse', 'Pushster',
    'Qahiri', 'Quando', 'Quantico', 'Quattrocento', 'Quattrocento Sans', 'Questrial',
    'Quicksand', 'Quintessential', 'Qwigley', 'Qwitcher Grypen', 'Racing Sans One',
    'Radio Canada', 'Radio Canada Big', 'Radley', 'Rajdhani', 'Rakkas', 'Raleway',
    'Raleway Dots', 'Ramabhadra', 'Ramaraja', 'Rambla', 'Rammetto One', 'Rampart One',
    'Ranchers', 'Rancho', 'Ranga', 'Rasa', 'Rationale', 'Ravi Prakash', 'Readex Pro',
    'Recursive', 'Red Hat Display', 'Red Hat Mono', 'Red Hat Text', 'Red Rose',
    'Redacted', 'Redacted Script', 'Redressed', 'Reem Kufi', 'Reem Kufi Fun',
    'Reem Kufi Ink', 'Reenie Beanie', 'Reggae One', 'Revalia', 'Rhodium Libre',
    'Ribeye', 'Ribeye Marrow', 'Righteous', 'Risque', 'Road Rage', 'Roboto',
    'Roboto Condensed', 'Roboto Flex', 'Roboto Mono', 'Roboto Serif', 'Roboto Slab',
    'Rochester', 'Rock 3D', 'Rock Salt', 'RocknRoll One', 'Rockstar', 'Rokkitt',
    'Romanesco', 'Ropa Sans', 'Rosario', 'Rosarivo', 'Rouge Script', 'Rowdies',
    'Rozha One', 'Rubik', 'Rubik 80s Fade', 'Rubik Beastly', 'Rubik Broken Fax',
    'Rubik Bubbles', 'Rubik Burned', 'Rubik Dirt', 'Rubik Distressed', 'Rubik Doodle Shadow',
    'Rubik Doodle Triangles', 'Rubik Gemstones', 'Rubik Glitch', 'Rubik Glitch Pop',
    'Rubik Iso', 'Rubik Lines', 'Rubik Maps', 'Rubik Marker Hatch', 'Rubik Maze',
    'Rubik Microbe', 'Rubik Mono One', 'Rubik Moonrocks', 'Rubik Pixels', 'Rubik Puddles',
    'Rubik Scribble', 'Rubik Spray Paint', 'Rubik Storm', 'Rubik Vinyl', 'Rubik Wet Paint',
    'Ruda', 'Rufina', 'Ruge Boogie', 'Ruluko', 'Rum Raisin', 'Ruslan Display',
    'Russo One', 'Ruthie', 'Ruwudu', 'Rye', 'SUSE', 'Sacramento', 'Sahitya',
    'Sail', 'Saira', 'Saira Condensed', 'Saira Extra Condensed', 'Saira Semi Condensed',
    'Saira Stencil One', 'Salsa', 'Sanchez', 'Sancreek', 'Sankofa Display',
    'Sansita', 'Sansita Swashed', 'Sarabun', 'Sarala', 'Sarina', 'Sarpanch',
    'Sassy Frass', 'Satisfy', 'Sawarabi Gothic', 'Sawarabi Mincho', 'Scada',
    'Scheherazade New', 'Schibsted Grotesk', 'Scho', 'Schoolbell', 'Scope One',
    'Seaweed Script', 'Secular One', 'Sedan', 'Sedan SC', 'Sen', 'Send Flowers',
    'Sevillana', 'Seymour One', 'Shadows Into Light', 'Shadows Into Light Two',
    'Shalimar', 'Shantell Sans', 'Shanti', 'Share', 'Share Tech', 'Share Tech Mono',
    'Shippori Antique', 'Shippori Antique B1', 'Shippori Mincho', 'Shippori Mincho B1',
    'Shizuru', 'Shojumaru', 'Short Stack', 'Shrikhand', 'Siemreap', 'Sigmar',
    'Sigmar One', 'Signika', 'Signika Negative', 'Siliguri', 'Silkscreen',
    'Simonetta', 'Single Day', 'Sirin Stencil', 'Six Caps', 'Sixtyfour', 'Sixtyfour Convergence',
    'Skranji', 'Slabo 13px', 'Slabo 27px', 'Slackey', 'Slackside One', 'Smokum',
    'Smooch', 'Smooch Sans', 'Smythe', 'Sniglet', 'Snippet', 'Snowburst One',
    'Sofadi One', 'Sofia', 'Sofia Sans', 'Sofia Sans Condensed', 'Sofia Sans Extra Condensed',
    'Sofia Sans Semi Condensed', 'Solitreo', 'Solway', 'Sometype Mono', 'Song Myung',
    'Sono', 'Sonsie One', 'Sora', 'Sorts Mill Goudy', 'Source Code Pro',
    'Source Sans 3', 'Source Sans Pro', 'Source Serif 4', 'Source Serif Pro',
    'Space Grotesk', 'Space Mono', 'Special Elite', 'Spectral', 'Spectral SC',
    'Spicy Rice', 'Spinnaker', 'Spirax', 'Splash', 'Spline Sans', 'Spline Sans Mono',
    'Squada One', 'Square Peg', 'Sree Krushnadevaraya', 'Sriracha', 'Srisakdi',
    'Staatliches', 'Stalinist One', 'Stalemate', 'Stalinist One', 'Static',
    'Stick', 'Stick No Bills', 'Stint Ultra Condensed', 'Stint Ultra Expanded',
    'Stoke', 'Strait', 'Style Script', 'Stylish', 'Sue Ellen Francisco',
    'Suez One', 'Sulphur Point', 'Sumana', 'Sunflower', 'Sunshiney', 'Supermercado One',
    'Sura', 'Suranna', 'Suravaram', 'Suwannaphum', 'Swanky and Moo Moo', 'Syncopate',
    'Syne', 'Syne Mono', 'Syne Tactile', 'Tac One', 'Tai Heritage Pro'
  ],

  creative: [
    'Lobster', 'Pacifico', 'Satisfy', 'Permanent Marker', 'Abril Fatface',
    'Fredoka', 'Lilita One', 'Faster One', 'Monoton', 'Righteous',
    'Bungee', 'Shrikhand', 'Sancreek', 'Eater', 'Nosifer', 'Creepster',
    'Butcherman', 'Metal Mania', 'Rye', 'Pirata One', 'Griffy',
    'Caesar Dressing', 'Emblema One', 'Luckiest Guy', 'Chewy', 'Concert One',
    'Alfa Slab One', 'Bangers', 'Boogaloo', 'Passion One', 'Russo One',
    'Architects Daughter', 'Patrick Hand', 'Amatic SC', 'Kalam', 'Caveat',
    'Dancing Script', 'Great Vibes', 'Tangerine', 'Allura', 'Parisienne',
    'Sacramento', 'Cookie', 'Mr Dafoe', 'Yellowtail', 'Courgette',
    'Kaushan Script', 'Lobster Two', 'Oleo Script', 'Damion',
    // Additional creative fonts
    'Sigmar', 'Sancreek', 'Barrio', 'Crushed', 'Creepster Caps', 'Frijole',
    'Germania One', 'Irish Grover', 'Life Savers', 'Smokum', 'Spicy Rice',
    'UnifrakturMaguntia', 'Rye', 'Ewert', 'Plaster', 'Trade Winds',
    'Sail', 'Monofett', 'Sofadi One', 'Freckle Face', 'Astloch',
    'Atomic Age', 'Aubrey', 'Averia Gruesa Libre', 'Averia Libre', 'Averia Sans Libre',
    'Averia Serif Libre', 'Bigelow Rules', 'Unlock', 'Supermercado One',
    'New Rocker', 'Hanalei', 'Hanalei Fill', 'Diplomata', 'Diplomata SC',
    'Dr Sugiyama', 'Eater', 'Elsie', 'Elsie Swash Caps', 'Emilys Candy',
    'Fascinate', 'Fascinate Inline', 'Federant', 'Felipa', 'Finger Paint',
    'Flavors', 'Fontdiner Swanky', 'Frijole', 'Fruktur', 'Galada',
    'Glass Antiqua', 'Gloria Hallelujah', 'GothicA1', 'Griffy', 'Grenze',
    'Grenze Gotisch', 'Goblin One', 'Gorditas', 'Grand Hotel', 'Griffy',
    'Henny Penny', 'IM Fell DW Pica', 'IM Fell DW Pica SC', 'IM Fell Double Pica',
    'IM Fell Double Pica SC', 'IM Fell English', 'IM Fell English SC',
    'IM Fell French Canon', 'IM Fell French Canon SC', 'IM Fell Great Primer',
    'IM Fell Great Primer SC', 'Iceberg', 'Iceland', 'Jacques Francois',
    'Jacques Francois Shadow', 'Jim Nightshade', 'Jolly Lodger', 'Joti One',
    'Julee', 'Kelly Slab', 'Kenia', 'Kirang Haerang', 'Kranky',
    'Lakki Reddy', 'Lancelot', 'Lemon', 'Life Savers', 'Lily Script One',
    'Limelight', 'Lobster Two', 'Londrina Outline', 'Londrina Shadow',
    'Londrina Sketch', 'Londrina Solid', 'Love Ya Like A Sister', 'Loved by the King',
    'Lovers Quarrel', 'Macondo', 'Macondo Swash Caps', 'MedievalSharp',
    'Medula One', 'Megrim', 'Metal', 'Metal Mania', 'Miltonian',
    'Miltonian Tattoo', 'Miniver', 'Modern Antiqua', 'Monofett', 'Monoton',
    'Mountains of Christmas', 'Mouse Memoirs', 'Mr Bedfort', 'Mr Dafoe', 'Mrs Saint Delafield',
    'Mrs Sheppards', 'Mystery Quest', 'Niconne', 'Nosifer', 'Nosifer Caps',
    'Nova Cut', 'Nova Flat', 'Nova Mono', 'Nova Oval', 'Nova Round',
    'Nova Script', 'Nova Slim', 'Nova Square', 'Offside', 'Oldenburg'
  ],

  futuristic: [
    'Space Grotesk', 'Orbitron', 'Exo 2', 'Audiowide', 'Electrolize',
    'Rajdhani', 'Saira', 'Michroma', 'Aldrich', 'Quantico',
    'Syncopate', 'Turret Road', 'Oxanium', 'Iceland',
    'Khand', 'Strait', 'Rationale', 'Share Tech', 'Wallpoet',
    'Iceberg', 'Changa', 'Saira Condensed', 'Saira Semi Condensed',
    'Saira Extra Condensed', 'Chakra Petch', 'Sarpanch', 'Black Ops One',
    'Tomorrow', 'Geo', 'Gruppo', 'Oi', 'Spline Sans', 'Spline Sans Mono',
    'Gurajada', 'Monofett', 'Monoton', 'Major Mono Display', 'Wire One',
    'Share Tech Mono',
    // Additional futuristic fonts
    'Exo', 'Exo 2', 'Audiowide', 'Bungee', 'Michroma', 'Play', 'Turret Road',
    'Proza Libre', 'Eczar', 'Amiko', 'Teko', 'Teko', 'Saira', 'Kanit',
    'Bruno Ace', 'Bruno Ace SC', 'Zen Dots', 'Blaka', 'Blaka Hollow',
    'Blaka Ink', 'Silkscreen', 'Press Start 2P', 'VT323', 'Pixelify Sans',
    'Tiny5', 'Jersey 10', 'Jersey 15', 'Jersey 20', 'Jersey 25',
    'Bungee Tint', 'Bungee Shade', 'Bungee Outline', 'Bungee Inline', 'Bungee Hairline',
    'Syne', 'Syne Mono', 'Syne Tactile', 'Iceland', 'Iceberg', 'Geo',
    'Jura', 'Strait', 'Aldrich', 'Armata', 'Economica', 'Belleza',
    'Wire One', 'Wallpoet', 'Rationale', 'Poiret One', 'Monda',
    'Gruppo', 'Chivo Mono', 'IBM Plex Mono', 'Martian Mono', 'Azeret Mono',
    'Red Hat Mono', 'Space Mono', 'Anonymous Pro', 'Cutive Mono',
    'Nova Mono', 'Share Tech Mono', 'Oxygen Mono', 'PT Mono',
    'Roboto Mono', 'Source Code Pro', 'Ubuntu Mono', 'Courier Prime',
    'Overpass Mono', 'Fira Mono', 'Cousine', 'DM Mono', 'B612 Mono',
    'JetBrains Mono', 'Nanum Gothic Coding', 'Inconsolata', 'Noto Sans Mono',
    'VT323', 'Xanh Mono', 'Spline Sans Mono', 'Fragment Mono'
  ],

  classic: [
    'Merriweather', 'Crimson Text', 'Source Serif 4', 'Bitter', 'Arvo',
    'Petrona', 'Gelasio', 'Neuton', 'Domine', 'Judson', 'Copse',
    'Glegoo', 'Quando', 'Trocchi', 'Lora', 'Libre Baskerville',
    'Playfair Display', 'EB Garamond', 'Crimson Pro', 'Alegreya',
    'Vollkorn', 'Cardo', 'Gentium Book Plus', 'Spectral', 'Slabo 27px',
    'Slabo 13px', 'Adamina', 'Brawler', 'Belgrano', 'Coustard',
    'Balthazar', 'Cambo', 'Enriqueta', 'Mate', 'Sanchez', 'Vidaloka',
    'Noticia Text', 'PT Serif', 'Droid Serif', 'Rokkitt', 'Tinos',
    'Old Standard TT', 'Marcellus', 'Bentham', 'Amethysta', 'Gabriela',
    'Martel', 'Rozha One', 'Suranna', 'Forum', 'Prata', 'Pridi',
    'Caudex', 'Radley', 'Lustria', 'Oranienbaum', 'Trirong',
    'Yrsa', 'Alice', 'Gilda Display', 'Abhaya Libre', 'Ledger',
    'Karma', 'Sumana', 'Rasa', 'Artifika', 'Andada Pro', 'Castoro',
    'Brygada 1918', 'Literata', 'Noto Serif', 'Halant', 'Taviraj',
    // Additional classic fonts
    'Alegreya SC', 'Alegreya Sans', 'Alegreya Sans SC', 'Aleo', 'Alike Angular',
    'Almarai', 'Amiri Quran', 'Andada', 'Arapey', 'Archivo Narrow',
    'Arbutus Slab', 'Artifika', 'Arvo', 'Average', 'Balthazar',
    'Bentham', 'Bevan', 'Bitter', 'Brawler', 'Buenard',
    'Cabin Condensed', 'Cambay', 'Cambo', 'Cantata One', 'Cardo',
    'Caudex', 'Cinzel Decorative', 'Copse', 'Coustard', 'Crimson Text',
    'Crushed', 'Cuprum', 'Cutive', 'David Libre', 'Della Respira',
    'Donegal One', 'Domine', 'Droid Serif', 'Eczar', 'Enriqueta',
    'Fanwood Text', 'Fenix', 'Fjord One', 'Forum', 'Francois One',
    'Frank Ruhl Libre', 'Fraunces', 'GFS Didot', 'GFS Neohellenic', 'Gabriela',
    'Gelasio', 'Gentium Basic', 'Gentium Book Basic', 'Gentium Book Plus', 'Gentium Plus',
    'Gilda Display', 'Glegoo', 'Gowun Batang', 'Gravitas One', 'Habibi',
    'Halant', 'Headland One', 'Hepta Slab', 'Hind Madurai', 'Hind Siliguri',
    'Hind Vadodara', 'IBM Plex Serif', 'Inknut Antiqua', 'Italiana', 'Inika',
    'Josefin Slab', 'Judson', 'Junge', 'Kalam', 'Kameron',
    'Karma', 'Katibeh', 'Khand', 'Kreon', 'Kurale',
    'Laila', 'Ledger', 'Linden Hill', 'Lipsum', 'Literata',
    'Lora', 'Lusitana', 'Lustria', 'Libre Bodoni', 'Libre Caslon Display',
    'Libre Caslon Text', 'Libre Franklin', 'Life Savers', 'Lilita One'
  ],

  playful: [
    'Poppins', 'Nunito', 'Rubik', 'Fredoka', 'Comfortaa', 'Baloo 2',
    'Sniglet', 'Chewy', 'Mali', 'Schoolbell', 'Patrick Hand',
    'Indie Flower', 'Architects Daughter', 'Amatic SC', 'Caveat',
    'Kalam', 'Gloria Hallelujah', 'Shadows Into Light', 'Just Me Again Down Here',
    'Rock Salt', 'Reenie Beanie', 'Walter Turncoat', 'Rancho',
    'Coming Soon', 'Sue Ellen Francisco', 'Crafty Girls', 'Annie Use Your Telescope',
    'Covered By Your Grace', 'Homemade Apple', 'Loved by the King', 'Over the Rainbow',
    'Waiting for the Sunrise', 'Give You Glory', 'The Girl Next Door',
    'Short Stack', 'Neucha', 'Pangolin', 'Sriracha', 'Gochi Hand',
    'Dekko', 'Dawning of a New Day', 'Delius', 'Handlee', 'Just Another Hand',
    'Marck Script', 'Kristi', 'Swanky and Moo Moo', 'Zeyada',
    'Bad Script', 'Nanum Pen Script', 'Nanum Brush Script', 'Hi Melody',
    'Gamja Flower', 'Cute Font', 'Do Hyeon', 'Stylish', 'Gaegu',
    'Jua', 'Sunflower', 'Single Day', 'Gugi', 'Yeon Sung', 'East Sea Dokdo',
    // Additional playful fonts
    'Abyssinica SIL', 'Aclonica', 'Acme', 'Actor', 'Advent Pro', 'Aguafina Script',
    'Akaya Kanadaka', 'Akaya Telivigala', 'Akronim', 'Aladin', 'Alata',
    'Alatsi', 'Aldrich', 'Alef', 'Alegreya', 'Alegreya SC', 'Aleo',
    'Alex Brush', 'Alfa Slab One', 'Alice', 'Alike', 'Allan',
    'Allerta', 'Allerta Stencil', 'Allison', 'Allura', 'Almarai',
    'Almendra', 'Almendra Display', 'Almendra SC', 'Amarante', 'Amaranth',
    'Amatic SC', 'Amethysta', 'Amiko', 'Amiri', 'Amita',
    'Anaheim', 'Andada', 'Andika', 'Angkor', 'Annie Use Your Telescope',
    'Anonymous Pro', 'Antic', 'Antic Didone', 'Antic Slab', 'Anton',
    'Antonio', 'Arapey', 'Arbutus', 'Arbutus Slab', 'Architects Daughter',
    'Archivo', 'Archivo Black', 'Archivo Narrow', 'Are You Serious', 'Aref Ruqaa',
    'Arima', 'Arimo', 'Arizonia', 'Armata', 'Arsenal',
    'Artifika', 'Arvo', 'Arya', 'Asap', 'Asap Condensed',
    'Asar', 'Asset', 'Assistant', 'Astloch', 'Asul',
    'Athiti', 'Atkinson Hyperlegible', 'Atma', 'Atomic Age', 'Aubrey',
    'Audiowide', 'Autour One', 'Average', 'Average Sans', 'Averia Gruesa Libre',
    'Averia Libre', 'Averia Sans Libre', 'Averia Serif Libre', 'Azeret Mono', 'B612',
    'B612 Mono', 'Bad Script', 'Bahiana', 'Bahianita', 'Bai Jamjuree',
    'Bakbak One', 'Ballet', 'Baloo 2', 'Baloo Bhai 2', 'Baloo Bhaijaan 2',
    'Baloo Bhaina 2', 'Baloo Chettan 2', 'Baloo Da 2', 'Baloo Paaji 2', 'Baloo Tamma 2',
    'Baloo Tammudu 2', 'Baloo Thambi 2', 'Balsamiq Sans', 'Balthazar', 'Bangers',
    'Barlow', 'Barlow Condensed', 'Barlow Semi Condensed', 'Barriecito', 'Barrio',
    'Basic', 'Baskervville', 'Battambang', 'Baumans', 'Bayon',
    'Be Vietnam Pro', 'Beau Rivage', 'Bebas Neue', 'Belgrano', 'Bellefair',
    'Belleza', 'Bellota', 'Bellota Text', 'BenchNine', 'Benne',
    'Bentham', 'Berkshire Swash', 'Besley', 'Beth Ellen', 'Bevan'
  ],

  decorative: [
    // Special decorative/color/pixel fonts from Google Fonts
    'Noto Color Emoji', 'Noto Emoji', 'Rubik Microbe', 'Rubik Moonrocks',
    'Rubik Burned', 'Rubik Wet Paint', 'Rubik Puddles', 'Rubik Glitch',
    'Rubik Gemstones', 'Rubik Pixels', 'Rubik Vinyl', 'Rubik Bubbles',
    'Rubik Dirt', 'Rubik Distressed', 'Rubik Spray Paint', 'Rubik Storm',
    'Rubik Marker Hatch', 'Rubik Maze', 'Rubik 80s Fade', 'Rubik Beastly',
    'Rubik Broken Fax', 'Rubik Doodle Shadow', 'Rubik Doodle Triangles',
    'Rubik Glitch Pop', 'Rubik Iso', 'Rubik Lines', 'Rubik Maps', 'Rubik Scribble',
    'Palette Mosaic', 'Kablammo', 'Nabla', 'Bungee Spice', 'Bungee Color',
    'Climate Crisis', 'Foldit', 'Tilt Warp', 'Tilt Prism', 'Tilt Neon',
    'Pixelify Sans', 'Silkscreen', 'Press Start 2P', 'VT323', 'DotGothic16',
    'Micro 5', 'Micro 5 Charted', 'Sixtyfour', 'Sixtyfour Convergence',
    'Jersey 10', 'Jersey 15', 'Jersey 20', 'Jersey 25', 'Jersey 10 Charted',
    'Jersey 15 Charted', 'Jersey 20 Charted', 'Jersey 25 Charted',
    'Jacquard 12', 'Jacquard 24', 'Jacquard 12 Charted', 'Jacquard 24 Charted',
    'Protest Guerrilla', 'Protest Revolution', 'Protest Riot', 'Protest Strike',
    'Rock 3D', 'Shizuru', 'Snowburst One', 'Splash', 'Spirax',
    'Srisakdi', 'Vast Shadow', 'Warnes', 'Smokum', 'Eater', 'Creepster'
  ]
};

// Create a flat array of all fonts with their categories
const allFonts = [];
Object.keys(fontsByVibe).forEach(category => {
  fontsByVibe[category].forEach(font => {
    if (!allFonts.find(f => f.name === font)) {
      allFonts.push({ name: font, category });
    }
  });
});

// ====================
// FONT LOADING (Lazy Loading)
// ====================

const loadedFonts = new Set();

// Fonts available via CDN (not Google Fonts)
const cdnFonts = {
  'Hack': 'https://cdn.jsdelivr.net/npm/hack-font@3/build/web/hack.css',
  'Iosevka': 'https://cdn.jsdelivr.net/npm/@fontsource/iosevka@5/index.css',
  'Victor Mono': 'https://cdn.jsdelivr.net/npm/victormono@latest/dist/index.css',
  'Cascadia Code': 'https://cdn.jsdelivr.net/npm/@fontsource/cascadia-code@5/index.css',
  'Cascadia Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/cascadia-mono@5/index.css',
  'Fantasque Sans Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/fantasque-sans-mono@5/index.css',
  'Mononoki': 'https://cdn.jsdelivr.net/npm/@fontsource/mononoki@5/index.css',
  'IBM Plex Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-mono@5/index.css',
  'Fira Code': 'https://cdn.jsdelivr.net/npm/@fontsource/fira-code@5/index.css',
  'Fira Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/fira-mono@5/index.css',
  'Source Code Pro': 'https://cdn.jsdelivr.net/npm/@fontsource/source-code-pro@5/index.css',
  'JetBrains Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/jetbrains-mono@5/index.css',
  'Inconsolata': 'https://cdn.jsdelivr.net/npm/@fontsource/inconsolata@5/index.css',
  'Ubuntu Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/ubuntu-mono@5/index.css',
  'Roboto Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/roboto-mono@5/index.css',
  'Space Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/space-mono@5/index.css',
  'Overpass Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/overpass-mono@5/index.css',
  'Red Hat Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/red-hat-mono@5/index.css',
  'Recursive': 'https://cdn.jsdelivr.net/npm/@fontsource/recursive@5/index.css',
  'Martian Mono': 'https://cdn.jsdelivr.net/npm/@fontsource/martian-mono@5/index.css'
};

// Load a single font on-demand
function loadFont(fontName) {
  if (loadedFonts.has(fontName)) return;

  const link = document.createElement('link');

  // Check if font is available via alternative CDN
  if (cdnFonts[fontName]) {
    link.href = cdnFonts[fontName];
  } else {
    // Default to Google Fonts
    link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(/ /g, '+')}:wght@400;700&display=swap`;
  }

  link.rel = 'stylesheet';
  document.head.appendChild(link);

  loadedFonts.add(fontName);
}

// ====================
// DOM ELEMENTS
// ====================

const textInput = document.getElementById('textInput');
const fontGrid = document.getElementById('fontGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const darkModeToggle = document.getElementById('darkModeToggle');
const sizeButtons = document.querySelectorAll('.size-btn');

// ====================
// STATE
// ====================

let currentFilter = 'all';
let currentSize = 'medium';

// ====================
// RENDER FONT GRID
// ====================

function renderFonts(sampleText, filter = 'all') {
  fontGrid.innerHTML = '';

  const fontsToShow = filter === 'all'
    ? allFonts
    : allFonts.filter(f => f.category === filter);

  fontsToShow.forEach(font => {
    const card = document.createElement('a');
    card.href = `https://fonts.google.com/specimen/${font.name.replace(/ /g, '+')}`;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.className = 'font-card loading';
    card.dataset.category = font.category;
    card.dataset.font = font.name;

    card.innerHTML = `
      <div class="font-name">${font.name}</div>
      <div class="sample" style="font-family: '${font.name}', sans-serif;">
        ${sampleText}
      </div>
    `;

    fontGrid.appendChild(card);
  });

  // Set up lazy loading for new cards
  setupLazyLoading();
}

// ====================
// LAZY LOADING SETUP
// ====================

function setupLazyLoading() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const fontName = card.dataset.font;

        // Load font and mark card as loaded
        loadFont(fontName);
        card.classList.remove('loading');
        card.classList.add('loaded');

        // Stop observing this card
        observer.unobserve(card);
      }
    });
  }, {
    rootMargin: '300px' // Load fonts 300px before they enter viewport
  });

  // Observe all font cards
  document.querySelectorAll('.font-card.loading').forEach(card => {
    observer.observe(card);
  });
}

// ====================
// TEXT INPUT HANDLER
// ====================

textInput.addEventListener('input', (e) => {
  const newText = e.target.value || 'The quick brown fox jumps over the lazy dog';
  const samples = document.querySelectorAll('.sample');

  samples.forEach(sample => {
    sample.textContent = newText;
  });
});

// ====================
// DARK MODE TOGGLE
// ====================

darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  // Save preference
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('darkMode', isDark);
});

// Load dark mode preference on page load
if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark-mode');
}

// ====================
// SIZE TOGGLE HANDLERS
// ====================

sizeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    sizeButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update size class on body
    document.body.classList.remove('size-small', 'size-medium', 'size-large');
    document.body.classList.add(`size-${btn.dataset.size}`);
    currentSize = btn.dataset.size;
  });
});

// ====================
// UPDATE FILTER COUNTS
// ====================

function updateFilterCounts() {
  filterButtons.forEach(btn => {
    const filter = btn.dataset.filter;
    let count;

    if (filter === 'all') {
      count = allFonts.length;
    } else {
      count = allFonts.filter(f => f.category === filter).length;
    }

    btn.textContent = `${btn.textContent.split(' (')[0]} (${count})`;
  });
}

// ====================
// FILTER HANDLERS
// ====================

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update filter and re-render
    currentFilter = btn.dataset.filter;
    const currentText = textInput.value;
    renderFonts(currentText, currentFilter);
  });
});

// ====================
// INITIALIZE
// ====================

// Set initial size class
document.body.classList.add(`size-${currentSize}`);

// Update filter counts
updateFilterCounts();

// Render initial grid
const initialText = textInput.value;
renderFonts(initialText, currentFilter);
