"""
Contenido de ejemplo que se carga automáticamente cuando se crea una profe nueva.
Así ya tiene temas, lecciones y juegos rápidos listos para probar (y puede editarlos o borrarlos).
"""
import db

# ---------------------------------------------------------------- temas
# (título, título en español, emoji, color, [(palabra, traducción, emoji, oración)])
TOPICS = [
    ("My House", "La casa", "🏠", "#ff5fa2", [
        ("bed", "cama", "🛏️", "I sleep in my bed."),
        ("sofa", "sillón", "🛋️", "The sofa is very soft."),
        ("lamp", "lámpara", "💡", "Turn on the lamp, please."),
        ("door", "puerta", "🚪", "Close the door."),
        ("window", "ventana", "🪟", "I can see the sun from the window."),
        ("chair", "silla", "🪑", "Sit on the chair."),
        ("mirror", "espejo", "🪞", "I look in the mirror."),
        ("key", "llave", "🔑", "Where is my key? It's under the sofa."),
    ]),
    ("Supermarket", "Supermercado", "🛒", "#ff9f1c", [
        ("apple", "manzana", "🍎", "The apple is red."),
        ("banana", "banana", "🍌", "Monkeys love bananas."),
        ("bread", "pan", "🍞", "I eat bread for breakfast."),
        ("milk", "leche", "🥛", "Can I have some milk, please?"),
        ("cheese", "queso", "🧀", "Mice like cheese."),
        ("egg", "huevo", "🥚", "The chicken has an egg."),
        ("carrot", "zanahoria", "🥕", "Rabbits eat carrots."),
        ("tomato", "tomate", "🍅", "I want a tomato salad."),
    ]),
    ("At School", "En la escuela", "🏫", "#3a86ff", [
        ("book", "libro", "📖", "Open your book, please."),
        ("pencil", "lápiz", "✏️", "I write with a pencil."),
        ("backpack", "mochila", "🎒", "My backpack is blue."),
        ("ruler", "regla", "📏", "The ruler is long."),
        ("scissors", "tijera", "✂️", "Cut the paper with the scissors."),
        ("teacher", "maestra", "👩‍🏫", "My teacher is very nice."),
        ("computer", "computadora", "💻", "We use the computer in class."),
        ("crayon", "crayón", "🖍️", "I draw with a green crayon."),
    ]),
    ("In the Park", "En el parque", "🌳", "#2ecc71", [
        ("tree", "árbol", "🌳", "The tree is very tall."),
        ("flower", "flor", "🌸", "The flower is pink."),
        ("ball", "pelota", "⚽", "Kick the ball!"),
        ("dog", "perro", "🐶", "The dog can run fast."),
        ("bird", "pájaro", "🐦", "The bird can fly."),
        ("sun", "sol", "☀️", "The sun is hot and yellow."),
        ("bike", "bicicleta", "🚲", "I ride my bike in the park."),
        ("kite", "barrilete", "🪁", "My kite is in the sky."),
    ]),
    ("Animals", "Animales", "🦁", "#f7b500", [
        ("lion", "león", "🦁", "The lion is the king."),
        ("elephant", "elefante", "🐘", "The elephant is very big."),
        ("monkey", "mono", "🐒", "The monkey eats a banana."),
        ("giraffe", "jirafa", "🦒", "The giraffe has a long neck."),
        ("zebra", "cebra", "🦓", "The zebra is black and white."),
        ("snake", "serpiente", "🐍", "The snake is long."),
        ("penguin", "pingüino", "🐧", "Penguins like cold water."),
        ("bear", "oso", "🐻", "The bear is brown."),
    ]),
    ("At the Beach", "En la playa", "🏖️", "#0fa3b1", [
        ("sea", "mar", "🌊", "The sea is blue."),
        ("shell", "caracol", "🐚", "I find a shell on the sand."),
        ("fish", "pez", "🐟", "The fish swims in the water."),
        ("boat", "barco", "⛵", "The boat is on the sea."),
        ("crab", "cangrejo", "🦀", "The crab is red."),
        ("umbrella", "sombrilla", "⛱️", "We sit under the umbrella."),
        ("ice cream", "helado", "🍦", "I like chocolate ice cream."),
        ("sunglasses", "anteojos de sol", "🕶️", "I wear sunglasses."),
    ]),
    ("Colors", "Colores", "🎨", "#9b5de5", [
        ("red", "rojo", "🔴", "The apple is red."),
        ("blue", "azul", "🔵", "The sky is blue."),
        ("yellow", "amarillo", "🟡", "The sun is yellow."),
        ("green", "verde", "🟢", "The grass is green."),
        ("orange", "naranja", "🟠", "The carrot is orange."),
        ("purple", "violeta", "🟣", "Grapes are purple."),
        ("black", "negro", "⚫", "My cat is black."),
        ("white", "blanco", "⚪", "Snow is white."),
    ]),
    # --- Lugares para 6.º y 7.º (van con los escenarios nuevos)
    ("In the City", "En la ciudad", "🏙️", "#5b6ee1", [
        ("bank", "banco", "🏦", "The bank is big."),
        ("bakery", "panadería", "🥐", "I buy bread at the bakery."),
        ("traffic light", "semáforo", "🚦", "The traffic light is red. Stop!"),
        ("bus stop", "parada de colectivo", "🚏", "I wait at the bus stop."),
        ("street", "calle", "🛣️", "My street is long."),
        ("bridge", "puente", "🌉", "The bridge is very big."),
        ("museum", "museo", "🏛️", "The museum is very old."),
        ("police station", "comisaría", "🚓", "The police station is near my house."),
    ]),
    ("At the Restaurant", "En el restaurante", "🍽️", "#e63946", [
        ("waiter", "mozo", "🤵", "The waiter is nice."),
        ("menu", "menú", "📋", "The menu, please."),
        ("bill", "cuenta", "🧾", "The bill, please!"),
        ("fork", "tenedor", "🍴", "I eat with a fork."),
        ("knife", "cuchillo", "🔪", "The knife is sharp."),
        ("spoon", "cuchara", "🥄", "I eat soup with a spoon."),
        ("soup", "sopa", "🍲", "The soup is hot."),
        ("dessert", "postre", "🍰", "I want ice cream for dessert."),
    ]),
    ("At the Hospital", "En el hospital", "🏥", "#2ec4b6", [
        ("doctor", "médico/a", "🧑‍⚕️", "The doctor helps me."),
        ("nurse", "enfermero/a", "👩‍⚕️", "The nurse is kind."),
        ("headache", "dolor de cabeza", "🤕", "I have a headache."),
        ("fever", "fiebre", "🤒", "I have a fever."),
        ("cough", "tos", "😷", "I have a cough."),
        ("medicine", "remedio", "💊", "I take my medicine."),
        ("thermometer", "termómetro", "🌡️", "The nurse has a thermometer."),
        ("ambulance", "ambulancia", "🚑", "The ambulance is fast."),
    ]),
    ("At the Stadium", "En el estadio", "🏟️", "#2a9d3f", [
        ("ball", "pelota", "⚽", "Kick the ball!"),
        ("goal", "gol", "🥅", "Goal! We win!"),
        ("team", "equipo", "👥", "My team is the best!"),
        ("player", "jugador/a", "🏃", "The player is fast."),
        ("referee", "árbitro/a", "🟨", "The referee has a whistle."),
        ("fans", "hinchas", "📣", "The fans are happy."),
        ("trophy", "trofeo", "🏆", "We win the trophy!"),
        ("medal", "medalla", "🥇", "I have a gold medal."),
    ]),
    ("At the Airport", "En el aeropuerto", "✈️", "#4361ee", [
        ("plane", "avión", "✈️", "The plane is big."),
        ("passport", "pasaporte", "🛂", "This is my passport."),
        ("suitcase", "valija", "🧳", "My suitcase is heavy."),
        ("ticket", "pasaje", "🎫", "Here is your ticket."),
        ("pilot", "piloto", "🧑‍✈️", "The pilot is in the plane."),
        ("flight", "vuelo", "🛫", "My flight is at ten."),
        ("gate", "puerta de embarque", "🚪", "Go to gate 5."),
        ("map", "mapa", "🗺️", "Look at the map."),
    ]),
    ("At the Library", "En la biblioteca", "📚", "#8d5a3b", [
        ("book", "libro", "📕", "I like this book."),
        ("dictionary", "diccionario", "📖", "I use a dictionary."),
        ("shelf", "estante", "📚", "The books are on the shelf."),
        ("librarian", "bibliotecario/a", "🧑‍💼", "The librarian is nice."),
        ("magazine", "revista", "📰", "My dad reads a magazine."),
        ("comic", "historieta", "💬", "I like comics."),
        ("computer", "computadora", "💻", "I use the computer."),
        ("quiet", "silencio", "🤫", "Be quiet, please!"),
    ]),
]

# (título, descripción, escena, índice del tema, actividades)
LESSONS = [
    ("My House", "Aprendemos las cosas de la casa", "house", 0, "explore,cards,read,write,quiz"),
    ("At the Supermarket", "Vamos de compras y aprendemos comidas", "supermarket", 1, "explore,read,write,quiz"),
    ("At School", "Los útiles y las cosas del aula", "school", 2, "cards,explore,read,write"),
    ("In the Park", "Jugamos al aire libre", "park", 3, "explore,read,write,quiz"),
    ("At the Zoo", "Conocemos a los animales", "zoo", 4, "cards,read,write,quiz"),
    ("At the Beach", "Un día de sol en la playa", "beach", 5, "explore,read,write,quiz"),
    ("In the City", "Recorremos la ciudad y sus lugares", "city", 7, "explore,cards,read,write,quiz"),
    ("At the Restaurant", "Pedimos comida en inglés", "restaurant", 8, "explore,cards,read,write,quiz"),
    ("At the Hospital", "El cuerpo, la salud y el médico", "hospital", 9, "explore,cards,read,write,quiz"),
    ("At the Stadium", "Deportes, equipos y partidos", "stadium", 10, "explore,cards,read,write,quiz"),
    ("At the Airport", "Nos vamos de viaje", "airport", 11, "explore,cards,read,write,quiz"),
    ("At the Library", "Libros, lectura y silencio", "library", 12, "explore,cards,read,write,quiz"),
]

# Lecciones de los escenarios nuevos (las agrega agregar_lecciones.py a las profes que ya existen)
NEW_SCENES = ["city", "restaurant", "hospital", "stadium", "airport", "library"]
NEW_SCENES_MARK = "escenarios_6to_7mo"  # se guarda en seed_marks para no cargarlas dos veces

# Oraciones de la primera versión (más difíciles). Al arrancar se cambian por las nuevas más fáciles,
# solo si la profe no las editó.
EASY_SENTENCES_MARK = "oraciones_faciles_v1"
OLD_SENTENCES = [
    ("In the City", "bank", "The bank is next to the bakery."),
    ("In the City", "traffic light", "Turn left at the traffic light."),
    ("In the City", "bus stop", "I wait for the bus at the bus stop."),
    ("In the City", "street", "There are many cars in the street."),
    ("In the City", "bridge", "We walk across the bridge."),
    ("In the City", "museum", "The museum is opposite the park."),
    ("In the City", "police station", "The police station is on Main Street."),
    ("At the Restaurant", "waiter", "The waiter brings our food."),
    ("At the Restaurant", "menu", "Can I see the menu, please?"),
    ("At the Restaurant", "bill", "Can we have the bill, please?"),
    ("At the Restaurant", "fork", "I eat spaghetti with a fork."),
    ("At the Restaurant", "knife", "Be careful, the knife is sharp."),
    ("At the Restaurant", "soup", "The soup is very hot."),
    ("At the Restaurant", "dessert", "For dessert, I'd like a piece of cake."),
    ("At the Hospital", "doctor", "The doctor checks my heart."),
    ("At the Hospital", "nurse", "The nurse is very kind."),
    ("At the Hospital", "fever", "She has a fever, she feels very hot."),
    ("At the Hospital", "cough", "I have a bad cough."),
    ("At the Hospital", "medicine", "Take this medicine twice a day."),
    ("At the Hospital", "thermometer", "The thermometer says 38 degrees."),
    ("At the Hospital", "ambulance", "The ambulance goes very fast."),
    ("At the Stadium", "goal", "Our team scores a goal!"),
    ("At the Stadium", "team", "There are eleven players on a team."),
    ("At the Stadium", "player", "My favourite player is very fast."),
    ("At the Stadium", "referee", "The referee shows a yellow card."),
    ("At the Stadium", "fans", "The fans sing and shout."),
    ("At the Stadium", "trophy", "The winners get a trophy."),
    ("At the Stadium", "medal", "She wins a gold medal."),
    ("At the Airport", "plane", "The plane lands at five o'clock."),
    ("At the Airport", "passport", "Don't forget your passport!"),
    ("At the Airport", "suitcase", "My suitcase is very heavy."),
    ("At the Airport", "pilot", "The pilot flies the plane."),
    ("At the Airport", "flight", "The flight to London is late."),
    ("At the Airport", "gate", "Our flight leaves from gate 12."),
    ("At the Airport", "map", "Look at the map of the city."),
    ("At the Library", "book", "I'm reading a great book."),
    ("At the Library", "dictionary", "Look up the word in the dictionary."),
    ("At the Library", "librarian", "The librarian helps me find a book."),
    ("At the Library", "comic", "I love reading comics."),
    ("At the Library", "computer", "We use the computer to do homework."),
    ("At the Library", "quiet", "Please be quiet in the library."),
]

# Juegos rápidos: (título, emoji, segundos, [(emoji, pregunta, [correcta, mal, mal, mal])])
QUICK_GAMES = [
    ("Food & Supermarket", "🛒", 20, [
        ("🍎", "¿Cómo se dice 'manzana' en inglés?", ["Apple", "Orange", "Banana", "Grape"]),
        ("🍞", "'Bread' significa...", ["Pan", "Leche", "Queso", "Huevo"]),
        ("🥛", "Which one is a drink?", ["Milk", "Cheese", "Rice", "Egg"]),
        ("🍌", "Complete: 'I would like ___ banana, please.'", ["a", "an", "many", "two"]),
        ("🥕", "¿Cómo se dice 'zanahoria'?", ["Carrot", "Potato", "Tomato", "Onion"]),
        ("🛒", "Read: 'Anna buys three apples and one cake.' How many apples?", ["Three", "One", "Two", "Four"]),
        ("💲", "'How much is it?' significa...", ["¿Cuánto cuesta?", "¿Cuántos hay?", "¿Dónde está?", "¿Qué es esto?"]),
        ("🧺", "Which one is a fruit?", ["Strawberry", "Chicken", "Fish", "Bread"]),
        ("🧀", "¿Cuál está bien escrito? (queso)", ["Cheese", "Chese", "Chees", "Cheesse"]),
        ("💧", "Complete: 'Can I ___ some water, please?'", ["have", "has", "having", "am"]),
    ]),
    ("My House", "🏠", 20, [
        ("🛏️", "'Bed' significa...", ["Cama", "Mesa", "Silla", "Puerta"]),
        ("🍳", "Where do you cook?", ["Kitchen", "Bathroom", "Bedroom", "Garden"]),
        ("🪟", "¿Cómo se dice 'ventana'?", ["Window", "Door", "Wall", "Roof"]),
        ("🐱", "Complete: 'The cat ___ under the table.'", ["is", "are", "am", "be"]),
        ("🛋️", "The sofa is usually in the...", ["Living room", "Bathroom", "Kitchen", "Garage"]),
        ("🏡", "Read: 'My house has two bedrooms and a big garden.' How many bedrooms?", ["Two", "One", "Three", "Big"]),
        ("💡", "¿Cómo se dice 'lámpara'?", ["Lamp", "Clock", "Mirror", "Chair"]),
        ("🪑", "Complete: 'There ___ three chairs in the kitchen.'", ["are", "is", "am", "be"]),
        ("🐘", "What is the opposite of 'big'?", ["Small", "Tall", "Long", "Old"]),
        ("🛁", "'Bathroom' significa...", ["Baño", "Dormitorio", "Cocina", "Patio"]),
    ]),
    ("At School", "🏫", 20, [
        ("✏️", "'Pencil' significa...", ["Lápiz", "Lapicera", "Goma", "Regla"]),
        ("🎒", "¿Cómo se dice 'mochila'?", ["Backpack", "Book", "Desk", "Board"]),
        ("📖", "Complete: 'Open your ___, please.'", ["book", "bread", "bed", "bike"]),
        ("👩‍🏫", "Who teaches the class?", ["The teacher", "The doctor", "The chef", "The pilot"]),
        ("📏", "Read: 'Tom has a red pencil and a blue ruler.' What color is the ruler?", ["Blue", "Red", "Green", "Yellow"]),
        ("🚻", "'Can I go to the bathroom?' significa...", ["¿Puedo ir al baño?", "¿Dónde está el baño?", "¿Vas al baño?", "Voy al baño"]),
        ("👧", "Complete: 'She ___ a student.'", ["is", "are", "am", "be"]),
        ("🧽", "¿Cómo se dice 'goma de borrar'?", ["Eraser", "Scissors", "Glue", "Ruler"]),
        ("🔢", "Which subject uses numbers?", ["Math", "Art", "Music", "History"]),
        ("✂️", "¿Cuál está bien escrito? (tijera)", ["Scissors", "Sisors", "Scisors", "Sizzors"]),
    ]),
    ("Colors & Numbers", "🎨", 15, [
        ("🟡", "'Yellow' es...", ["Amarillo", "Azul", "Rojo", "Verde"]),
        ("7️⃣", "¿Cómo se dice 7 en inglés?", ["Seven", "Six", "Eleven", "Nine"]),
        ("🎨", "Red + Yellow = ?", ["Orange", "Purple", "Green", "Brown"]),
        ("🔢", "'Twelve' es el número...", ["12", "20", "2", "11"]),
        ("🌳", "Read: 'The sky is blue and the grass is green.' What color is the grass?", ["Green", "Blue", "Yellow", "Grey"]),
        ("🎂", "¿Cómo se dice 15?", ["Fifteen", "Fifty", "Five", "Fourteen"]),
        ("❄️", "What color is snow?", ["White", "Black", "Pink", "Brown"]),
        ("➕", "Five + three = ?", ["Eight", "Seven", "Nine", "Six"]),
        ("🟣", "'Purple' es...", ["Violeta", "Rosa", "Marrón", "Gris"]),
        ("💯", "¿Cómo se dice 100?", ["One hundred", "Ten", "One thousand", "Ten hundred"]),
    ]),
    ("Actions & Routines", "⚽", 20, [
        ("⏰", "Complete: 'I ___ up at 7 o'clock.'", ["get", "gets", "getting", "to get"]),
        ("🥣", "Complete: 'She ___ breakfast every day.'", ["eats", "eat", "eating", "to eat"]),
        ("🏃", "'Run' significa...", ["Correr", "Saltar", "Nadar", "Caminar"]),
        ("🏊", "¿Cómo se dice 'nadar'?", ["Swim", "Sing", "Sleep", "Sit"]),
        ("⚽", "Complete: 'They ___ football on Saturdays.'", ["play", "plays", "playing", "is play"]),
        ("🪥", "Read: 'Lucas brushes his teeth after dinner.' When?", ["After dinner", "Before breakfast", "At school", "At lunch"]),
        ("🕷️", "Complete: 'He ___ not like spiders.'", ["does", "do", "is", "are"]),
        ("💃", "'Can you dance?' — 'Yes, I ___.'", ["can", "do", "am", "does"]),
        ("📚", "'Read' significa...", ["Leer", "Escribir", "Escuchar", "Hablar"]),
        ("🦘", "Which word is an action?", ["Jump", "Happy", "Blue", "Table"]),
    ]),
]


def save_questions(game_id, questions):
    """questions: lista de dicts {text, emoji, options[4], correct}"""
    db.execute("DELETE FROM quick_questions WHERE game_id=%s", (game_id,))
    rows = []
    for i, q in enumerate(questions):
        opts = (list(q["options"]) + ["", "", "", ""])[:4]
        rows.append((game_id, i, q["text"], q.get("emoji", ""), opts[0], opts[1], opts[2], opts[3], int(q["correct"])))
    db.execute_many(
        "INSERT INTO quick_questions (game_id, position, text, emoji, opt1, opt2, opt3, opt4, correct) "
        "VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s)", rows)


def seed_teacher(teacher_id):
    topic_ids = []
    for title, title_es, emoji, color, words in TOPICS:
        tid = db.execute(
            "INSERT INTO topics (teacher_id, title, title_es, emoji, color) VALUES (%s,%s,%s,%s,%s)",
            (teacher_id, title, title_es, emoji, color))
        topic_ids.append(tid)
        db.execute_many(
            "INSERT INTO words (topic_id, word, translation, emoji, sentence, position) VALUES (%s,%s,%s,%s,%s,%s)",
            [(tid, w, t, e, s, i) for i, (w, t, e, s) in enumerate(words)])

    for pos, (title, desc, scene, topic_index, activities) in enumerate(LESSONS):
        lid = db.execute(
            "INSERT INTO lessons (teacher_id, title, description, scene, activities, position) VALUES (%s,%s,%s,%s,%s,%s)",
            (teacher_id, title, desc, scene, activities, pos + 1))
        db.execute("INSERT INTO lesson_topics (lesson_id, topic_id) VALUES (%s,%s)", (lid, topic_ids[topic_index]))

    for title, emoji, seconds, questions in QUICK_GAMES:
        gid = db.execute("INSERT INTO quick_games (teacher_id, title, emoji, time_limit) VALUES (%s,%s,%s,%s)",
                         (teacher_id, title, emoji, seconds))
        save_questions(gid, [{"emoji": e, "text": t, "options": o, "correct": 0} for e, t, o in questions])

    # Las profes nuevas ya tienen las lecciones de los escenarios nuevos
    db.execute("INSERT IGNORE INTO seed_marks (teacher_id, mark) VALUES (%s,%s)", (teacher_id, NEW_SCENES_MARK))


def add_new_scene_lessons(teacher_id):
    """Agrega a una profe que ya existía las lecciones de los escenarios nuevos (con sus temas y palabras).
    Si ya tiene una lección con ese escenario, la saltea. Devuelve cuántas lecciones agregó."""
    added = 0
    for title, desc, scene, topic_index, activities in LESSONS:
        if scene not in NEW_SCENES:
            continue
        if db.query_one("SELECT id FROM lessons WHERE teacher_id=%s AND scene=%s", (teacher_id, scene)):
            continue
        t_title, t_es, emoji, color, words = TOPICS[topic_index]
        row = db.query_one("SELECT id FROM topics WHERE teacher_id=%s AND title=%s", (teacher_id, t_title))
        if row:
            tid = row["id"]
        else:
            tid = db.execute("INSERT INTO topics (teacher_id, title, title_es, emoji, color) VALUES (%s,%s,%s,%s,%s)",
                             (teacher_id, t_title, t_es, emoji, color))
            db.execute_many(
                "INSERT INTO words (topic_id, word, translation, emoji, sentence, position) VALUES (%s,%s,%s,%s,%s,%s)",
                [(tid, w, t, e, s, i) for i, (w, t, e, s) in enumerate(words)])
        pos = db.query_one("SELECT COALESCE(MAX(position), 0) AS p FROM lessons WHERE teacher_id=%s", (teacher_id,))["p"]
        lid = db.execute(
            "INSERT INTO lessons (teacher_id, title, description, scene, activities, position) VALUES (%s,%s,%s,%s,%s,%s)",
            (teacher_id, title, desc, scene, activities, pos + 1))
        db.execute("INSERT INTO lesson_topics (lesson_id, topic_id) VALUES (%s,%s)", (lid, tid))
        added += 1
    return added


def apply_pending_updates():
    """Se corre al arrancar la app: a las profes que ya existían les agrega (una sola vez)
    las lecciones de los escenarios nuevos. Si después una profe borra alguna, no vuelve a aparecer."""
    pending = db.query("SELECT t.id, t.name FROM teachers t LEFT JOIN seed_marks m "
                       "ON m.teacher_id=t.id AND m.mark=%s WHERE m.teacher_id IS NULL", (NEW_SCENES_MARK,))
    for t in pending:
        n = add_new_scene_lessons(t["id"])
        db.execute("INSERT IGNORE INTO seed_marks (teacher_id, mark) VALUES (%s,%s)", (t["id"], NEW_SCENES_MARK))
        print(f"📚 {t['name']}: se agregaron {n} lecciones nuevas")
    pending = db.query("SELECT t.id FROM teachers t LEFT JOIN seed_marks m "
                       "ON m.teacher_id=t.id AND m.mark=%s WHERE m.teacher_id IS NULL", (EASY_SENTENCES_MARK,))
    for t in pending:
        simplify_old_sentences(t["id"])
        db.execute("INSERT IGNORE INTO seed_marks (teacher_id, mark) VALUES (%s,%s)", (t["id"], EASY_SENTENCES_MARK))


def simplify_old_sentences(teacher_id):
    """Cambia las oraciones viejas de los temas nuevos por las versiones fáciles (si la profe no las tocó)."""
    new = {(t[0], w[0]): w[3] for t in TOPICS for w in t[4]}
    for title, word, old in OLD_SENTENCES:
        db.execute("UPDATE words w JOIN topics t ON t.id=w.topic_id SET w.sentence=%s "
                   "WHERE t.teacher_id=%s AND t.title=%s AND w.word=%s AND w.sentence=%s",
                   (new[(title, word)], teacher_id, title, word, old))
