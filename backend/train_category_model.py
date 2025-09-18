import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import joblib

# Synthetic dataset: merchant/notes and category
DATA = [
    ("Uber ride", "Travel"),
    ("Domino's Pizza", "Food"),
    ("Electricity bill", "Bills"),
    ("Amazon order", "Shopping"),
    ("Doctor visit", "Healthcare"),
    ("Movie ticket", "Entertainment"),
    ("Tuition fee", "Education"),
    ("Flight booking", "Travel"),
    ("Restaurant", "Food"),
    ("Mobile recharge", "Bills"),
    ("Bus ticket", "Travel"),
    ("Hospital bill", "Healthcare"),
    ("School books", "Education"),
    ("Netflix subscription", "Entertainment"),
    ("Grocery store", "Food"),
    ("Water bill", "Bills"),
    ("Online course", "Education"),
    ("Train ticket", "Travel"),
    ("Pharmacy", "Healthcare"),
    ("Clothing store", "Shopping"),
]

# Create DataFrame
merchants, categories = zip(*DATA)
df = pd.DataFrame({"merchant": merchants, "category": categories})

# TF-IDF vectorizer
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(df["merchant"])
y = df["category"]

# Train classifier
clf = LogisticRegression(max_iter=200)
clf.fit(X, y)

# Save model and vectorizer
joblib.dump(clf, "category_model.pkl")
joblib.dump(vectorizer, "category_vectorizer.pkl")

print("Model and vectorizer saved as category_model.pkl and category_vectorizer.pkl")
