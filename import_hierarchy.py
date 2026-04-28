import pandas as pd
import psycopg2

df = pd.read_csv("data/all_villages_clean.csv")

conn = psycopg2.connect(
    dbname="villages_db",
    user="postgres",
    password="postgres",
    host="localhost",
    port="5432"
)

cur = conn.cursor()

state_map = {}
district_map = {}
subdistrict_map = {}

batch = 1000
count = 0

for row in df.itertuples(index=False):

    state = row._1
    district = row._2
    subdistrict = row._3
    village = row._4

    # STATE
    if state not in state_map:
        cur.execute("INSERT INTO state (name) VALUES (%s) RETURNING id", (state,))
        state_map[state] = cur.fetchone()[0]

    state_id = state_map[state]

    # DISTRICT
    if (district, state_id) not in district_map:
        cur.execute(
            "INSERT INTO district (name, state_id) VALUES (%s, %s) RETURNING id",
            (district, state_id)
        )
        district_map[(district, state_id)] = cur.fetchone()[0]

    district_id = district_map[(district, state_id)]

    # SUBDISTRICT
    if (subdistrict, district_id) not in subdistrict_map:
        cur.execute(
            "INSERT INTO subdistrict (name, district_id) VALUES (%s, %s) RETURNING id",
            (subdistrict, district_id)
        )
        subdistrict_map[(subdistrict, district_id)] = cur.fetchone()[0]

    subdistrict_id = subdistrict_map[(subdistrict, district_id)]

    # VILLAGE
    cur.execute(
        "INSERT INTO village (name, subdistrict_id) VALUES (%s, %s)",
        (village, subdistrict_id)
    )

    count += 1

    # commit in batches (IMPORTANT)
    if count % batch == 0:
        conn.commit()
        print("Inserted:", count)

conn.commit()
cur.close()
conn.close()

print("DONE - Total inserted:", count)