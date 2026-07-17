import pandas as pd
from sqlalchemy import create_engine, text

# Update with your actual PostgreSQL credentials
DATABASE_URL = "postgresql://postgres:password@localhost:5432/leetcode_db"
engine = create_engine(DATABASE_URL)

def import_leetcode_data(csv_path):
    # Load your CSV file
    df = pd.read_csv(csv_path)
    
    with engine.begin() as conn:  # engine.begin() handles transactions automatically
        for _, row in df.iterrows():
            # 1. Insert the Question
            # Mapping: Link is used as description since your CSV lacks a 'description' column
            conn.execute(
                text("INSERT INTO questions (title, description, difficulty) VALUES (:title, :desc, :diff)"),
                {"title": row['Title'], "desc": str(row['Link']), "diff": row['Difficulty']}
            )
            # Fetch the ID of the question just inserted
            q_id = conn.execute(text("SELECT LASTVAL()")).scalar()
            
            # 2. Normalize and Insert Topics
            # 'Topics' column contains comma-separated values
            if pd.notna(row['Topics']):
                for topic_name in str(row['Topics']).split(','):
                    topic_name = topic_name.strip()
                    if topic_name:
                        # Insert topic if it doesn't exist
                        conn.execute(
                            text("INSERT INTO topics (name) VALUES (:name) ON CONFLICT (name) DO NOTHING"), 
                            {"name": topic_name}
                        )
                        # Get the topic ID
                        t_id = conn.execute(
                            text("SELECT id FROM topics WHERE name = :name"), 
                            {"name": topic_name}
                        ).scalar()
                        # Link in junction table
                        conn.execute(
                            text("INSERT INTO question_topics (question_id, topic_id) VALUES (:q_id, :t_id)"), 
                            {"q_id": q_id, "t_id": t_id}
                        )
    print("Data imported successfully!")

# Run the import
if __name__ == "__main__":
    import_leetcode_data('Leetcode.csv')