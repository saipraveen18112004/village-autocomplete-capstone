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

for index, row in df.iterrows():
    cur.execute("""
        INSERT INTO village (name, subdistrict_id)
        VALUES (%s, %s)
    """, (row["Village"], 1))  # temporary mapping

conn.commit()
cur.close()
conn.close()

print("Data inserted successfully")