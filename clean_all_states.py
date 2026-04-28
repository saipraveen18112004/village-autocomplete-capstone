import pandas as pd
import os

folder = r"C:\dataset"

all_data = []

for file in os.listdir(folder):
    file_path = os.path.join(folder, file)

    try:
        print("Reading:", file)

        # handle Excel files (.xls, .xlsx)
        if file.endswith(".xls") or file.endswith(".xlsx"):
            df = pd.read_excel(file_path, engine="xlrd")

        # skip other formats like .ods for now
        else:
            print("Skipped:", file)
            continue

        df = df.dropna()
        df = df.drop_duplicates()

        all_data.append(df)

    except Exception as e:
        print("Error in:", file, "->", e)

# combine only if data exists
if len(all_data) == 0:
    print("No data loaded")
else:
    final_df = pd.concat(all_data, ignore_index=True)
    print("Total rows:", len(final_df))

    final_df.to_csv("all_villages_clean.csv", index=False)
    print("Saved: all_villages_clean.csv")